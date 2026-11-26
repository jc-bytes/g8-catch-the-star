const gameLog = (() => {
  const sections = [
    {id:'details', title:'My details', prompt:'Use the name you want on your Word log.', fields:[
      ['firstName','First name','text'], ['lastName','Last name','text'], ['group','Group','text']
    ]},
    {id:'design', title:'Game design', prompt:'Describe the game you are building in Scratch.', fields:[
      ['goal','What is the goal of your game?'], ['player','What does Player do?'],
      ['star','What does Star do?'], ['obstacle','What does Obstacle do?'],
      ['movement','Why do the left and right arrows use −20 and +20?']
    ]},
    {id:'build', title:'Build check', prompt:'Think about the game you just tried.', fields:[
      ['buildNote','Which rule did you finish building? What will you test next?']
    ]},
    {id:'tests', title:'Five tests', prompt:'Test your own Scratch project. Start a new round for each test and write what actually happened.', fields:[
      ['resetResult','Green flag · What happened to the score and the three positions?'],
      ['leftResult','Left once · What was Player’s x position?'], ['rightResult','Right once · What was Player’s x position?'],
      ['starResult','Touch Star · What happened to the score, message and scripts?'],
      ['obstacleResult','Touch Obstacle · What did Player say and where did it go?'],
      ['testNote','After these five tests, which rule will you check again? Why?']
    ]},
    {id:'partner', title:'Partner check', prompt:'Use the comment from your partner check. Test the rule they named, then repeat the test.', fields:[
      ['comment','What did your classmate say?'], ['rule','Which rule did you check?'],
      ['firstResult','What happened the first time?'], ['decision','What did you change, or why did you keep the rule?'],
      ['repeatResult','What happened when you repeated the test?']
    ]},
    {id:'reflection', title:'Reflections', prompt:'Write one English sentence for each question.', fields:[
      ['loopReflection','Why do the touching checks belong inside forever?'],
      ['testReflection','How did a test help you decide whether to change your code?']
    ]},
    {id:'demo', title:'Demonstration', prompt:'Answer after you show your game.', fields:[
      ['demoNote','Which rule did you show in your demo? What is your next step?']
    ]}
  ];
  const allFields = sections.flatMap(section => section.fields);
  const sectionKeys = id => sections.find(section => section.id === id).fields.map(([key]) => key);
  const questionsByStep = {
    sprites: ['goal','player','star','obstacle'], arrows: ['movement'],
    obstacle: ['buildNote'], tests: sectionKeys('tests'),
    log: [...sectionKeys('partner'), ...sectionKeys('reflection')], present: ['demoNote']
  };
  const checkpoints = {
    obstacle: {key:'build', section:'build'},
    tests: {key:'test', section:'tests'},
    present: {key:'demo', section:'demo'}
  };
  const prefix = 'grade8.catch-the-star.game-log.v1.';
  const storedKeys = [
    ...allFields.map(([key]) => key),
    ...Object.values(checkpoints).flatMap(({key}) => [key+'Reached', key+'Date'])
  ];
  const answers = Object.create(null);
  const dialog = document.querySelector('#game-log');
  const trigger = document.querySelector('#log-launcher');
  const select = document.querySelector('#log-section');
  const fields = document.querySelector('#log-fields');
  const nextButton = document.querySelector('#log-continue');
  const exportButton = document.querySelector('#log-export');
  const scrollArea = document.querySelector('.log-scroll');
  const status = document.querySelector('#log-status');
  const defaultStatus = status.textContent;
  const storageWarning = 'This browser could not save your latest entries. Download your Word log from Game log before leaving.';
  let lastPage;
  const unsaved = new Set();

  for (const key of storedKeys) {
    try {
      answers[key] = localStorage.getItem(prefix + key) || '';
    } catch {
      status.textContent = storageWarning;
      answers[key] = '';
    }
  }
  for (const section of sections) select.add(new Option(section.title, section.id));

  function showSection() {
    const section = sections[select.selectedIndex];
    nextButton.hidden = select.selectedIndex === sections.length - 1;
    document.querySelector('#log-prompt').textContent = section.prompt;
    renderFields(fields, section.fields);
    scrollArea.scrollTop = 0;
  }

  function renderFields(container, definitions) {
    container.replaceChildren();
    for (const [key, prompt, type] of definitions) {
      const label = document.createElement('label');
      label.className = 'log-field';
      const caption = document.createElement('span');
      caption.textContent = prompt;
      const input = document.createElement(type ? 'input' : 'textarea');
      if (type) input.type = type;
      else input.rows = 2;
      input.name = key;
      input.value = answers[key];
      label.append(caption, input);
      container.append(label);
    }
  }

  function promptForDetails() {
    const details = sections.find(section => section.id === 'details');
    if (details.fields.every(([key]) => answers[key].trim())) return;
    const welcome = document.querySelector('#student-details');
    const container = welcome.querySelector('#details-fields');
    renderFields(container, details.fields);
    for (const input of container.querySelectorAll('input')) {
      input.required = true;
      input.pattern = '.*\\S.*';
    }
    welcome.querySelector('form').addEventListener('submit', () => {
      for (const input of container.querySelectorAll('input')) save(input.name, input.value.trim());
    }, {once:true});
    welcome.showModal();
    container.querySelector('input:invalid').focus();
  }

  trigger.addEventListener('click', () => {
    const page = location.hash.slice(1) || 'home';
    if (page !== lastPage) {
      const firstQuestion = questionsByStep[page]?.[0];
      const section = sections.find(item => item.fields.some(([key]) => key === firstQuestion));
      select.value = section?.id || (answers.firstName ? 'design' : 'details');
    }
    lastPage = page;
    showSection();
    dialog.showModal();
  });
  document.querySelector('#log-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.querySelector('#log-clear-menu').open = false;
    trigger.focus({preventScroll:true});
  });
  select.addEventListener('change', showSection);
  nextButton.addEventListener('click', () => {
    select.selectedIndex += 1;
    showSection();
    select.focus({preventScroll:true});
  });
  fields.addEventListener('submit', event => event.preventDefault());

  function save(key, value) {
    answers[key] = value;
    unsaved.add(key);
    try {
      if (value) localStorage.setItem(prefix + key, value);
      else localStorage.removeItem(prefix + key);
      unsaved.delete(key);
    } catch {
      // Keep the live value available for export even when storage is unavailable.
    }
    status.textContent = unsaved.size ? storageWarning : 'Saved in this browser.';
  }
  function syncInputs(key, value) {
    for (const input of document.querySelectorAll('.log-field [name]')) {
      if (input.name === key && input.value !== value) input.value = value;
    }
  }
  document.addEventListener('input', event => {
    const input = event.target;
    if (!input.closest('.log-field')) return;
    save(input.name, input.value);
    syncInputs(input.name, input.value);
    const inlineStatus = document.querySelector('#step-save-status');
    if (inlineStatus) inlineStatus.textContent = status.textContent;
  });

  function showStep(stepId) {
    const checkpoint = checkpoints[stepId];
    if (checkpoint && !answers[checkpoint.key+'Reached']) {
      save(checkpoint.key+'Reached', new Date().toISOString());
    }
    const container = document.querySelector('#step-fields');
    if (!container) return;
    const keys = questionsByStep[stepId];
    if (!keys) return;
    container.parentElement.hidden = false;
    renderFields(container, keys.map(key => allFields.find(([name]) => name === key)));
    document.querySelector('#step-save-status').textContent = unsaved.size ? storageWarning : defaultStatus;
  }
  window.addEventListener('storage', event => {
    if (event.storageArea !== localStorage || !event.key?.startsWith(prefix)) return;
    const key = event.key.slice(prefix.length);
    if (!Object.hasOwn(answers, key) || unsaved.has(key)) return;
    answers[key] = event.newValue || '';
    syncInputs(key, answers[key]);
  });
  document.querySelector('#log-clear').addEventListener('click', () => {
    for (const key of storedKeys) {
      save(key, '');
      syncInputs(key, '');
    }
    const inlineStatus = document.querySelector('#step-save-status');
    if (inlineStatus) inlineStatus.textContent = unsaved.size ? storageWarning : defaultStatus;
    select.value = 'details';
    document.querySelector('#log-clear-menu').open = false;
    showSection();
    if (!unsaved.size) status.textContent = 'This browser’s log is empty.';
    select.focus();
  });

  // Keep first visits separate from dates students entered in older logs.
  const wordNamespace = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const relNamespace = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const officeRel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/';
  const mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  function xmlText(value) {
    return value.replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '')
      .replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }
  function run(text, bold = false) {
    const lines = xmlText(text).split(/\r\n?|\n/);
    return '<w:r>' + (bold ? '<w:rPr><w:b/></w:rPr>' : '') +
      lines.map(line => '<w:t xml:space="preserve">'+line+'</w:t>').join('<w:br/>') + '</w:r>';
  }
  function paragraph(content, style, newPage = false) {
    return '<w:p><w:pPr><w:pStyle w:val="'+style+'"/>'+(newPage ? '<w:pageBreakBefore/>' : '')+'</w:pPr>'+content+'</w:p>';
  }
  function documentXML() {
    const name = [answers.firstName,answers.lastName].filter(Boolean).join(' ');
    let body = paragraph(run('Catch the Star game log'),'Title');
    body += paragraph(run('Student  ',true)+run(name || 'Unanswered')+run('     Group  ',true)+run(answers.group || 'Unanswered'),'Normal');
    for (const section of sections.slice(1)) {
      body += paragraph(run(section.title),'Heading1',section.id === 'tests');
      const checkpoint = Object.values(checkpoints).find(item => item.section === section.id);
      if (checkpoint) {
        const reached = answers[checkpoint.key+'Reached'];
        if (reached) body += paragraph(run('First opened in this browser  ', true)+run(new Date(reached).toLocaleString('en-US')), 'Normal');
        const previousDate = answers[checkpoint.key+'Date'];
        if (previousDate) body += paragraph(run('Date entered by student  ', true)+run(previousDate), 'Normal');
      }
      for (const [key, label] of section.fields) {
        body += paragraph(run(label+'  ', true)+run(answers[key].trim() || 'Unanswered'),'Normal');
      }
    }
    return '<w:document xmlns:w="'+wordNamespace+'"><w:body>'+body+
      '<w:sectPr><w:pgSz w:w="12240" w:h="15840"/><w:pgMar w:top="1008" w:bottom="1008" w:left="1080" w:right="1080"/></w:sectPr></w:body></w:document>';
  }
  const wordStyles = '<w:styles xmlns:w="'+wordNamespace+'">'+
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:pPr><w:spacing w:after="120"/></w:pPr><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="23"/></w:rPr></w:style>'+
    '<w:style w:type="paragraph" w:styleId="Title"><w:name w:val="Title"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:after="200"/></w:pPr><w:rPr><w:b/><w:sz w:val="44"/></w:rPr></w:style>'+
    '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:spacing w:before="200" w:after="100"/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:color w:val="483760"/><w:sz w:val="30"/></w:rPr></w:style></w:styles>';
  function filenamePart(value, fallback) {
    return value.trim().replace(/[^\p{L}\p{N}\p{M}'-]+/gu, '_').replace(/^_+|_+$/g,'').slice(0,70) || fallback;
  }
  exportButton.addEventListener('click', async event => {
    const button = event.currentTarget;
    button.disabled = true;
    try {
      const zip = new JSZip();
      zip.file('[Content_Types].xml','<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="'+mime+'.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
      zip.file('_rels/.rels','<Relationships xmlns="'+relNamespace+'"><Relationship Id="rId1" Type="'+officeRel+'officeDocument" Target="word/document.xml"/></Relationships>');
      zip.file('word/_rels/document.xml.rels','<Relationships xmlns="'+relNamespace+'"><Relationship Id="rId1" Type="'+officeRel+'styles" Target="styles.xml"/></Relationships>');
      zip.file('word/styles.xml',wordStyles);
      zip.file('word/document.xml',documentXML());
      const filename = 'G8_ExamLog_'+filenamePart(answers.firstName,'Firstname')+'_'+filenamePart(answers.lastName,'Lastname')+'.docx';
      const blob = await zip.generateAsync({type:'blob',compression:'DEFLATE',mimeType:mime});
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      dialog.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = unsaved.size ? storageWarning : 'Word log downloaded. '+defaultStatus;
    } catch {
      status.textContent = 'The Word download failed. Keep the log open and try again.';
    } finally {
      button.disabled = false;
    }
  });
  return {showStep, promptForDetails};
})();
