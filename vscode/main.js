/* =========================================================
   main.js — VS Code Theme Portfolio
   Tab management, sidebar toggle, file tree
   ========================================================= */

'use strict';

(function () {
  var sidebar    = document.querySelector('.sidebar');
  var tabBar     = document.querySelector('.tab-bar');
  var editorArea = document.querySelector('.editor-content');
  var treeFiles  = document.querySelectorAll('.tree-file');
  var treeFolders= document.querySelectorAll('.tree-folder');
  var mobileBtn  = document.querySelector('.mobile-toggle');

  var openTabs = [];
  var activeFile = null;

  // --- File Tree Click ---
  treeFiles.forEach(function (el) {
    el.addEventListener('click', function () {
      var fileId = el.getAttribute('data-file');
      openFile(fileId);
    });
  });

  // --- Folder Toggle ---
  treeFolders.forEach(function (el) {
    el.addEventListener('click', function () {
      el.classList.toggle('open');
    });
  });

  // --- Mobile sidebar toggle ---
  if (mobileBtn) {
    mobileBtn.addEventListener('click', function () {
      sidebar.classList.toggle('mobile-open');
    });
  }

  // --- Open file in tab ---
  function openFile(fileId) {
    // Activate tree item
    treeFiles.forEach(function (f) { f.classList.remove('active'); });
    var treeItem = document.querySelector('.tree-file[data-file="' + fileId + '"]');
    if (treeItem) treeItem.classList.add('active');

    // Add tab if not already open
    if (openTabs.indexOf(fileId) === -1) {
      openTabs.push(fileId);
      renderTabs();
    }

    activateTab(fileId);

    // Close mobile sidebar after selection
    if (window.innerWidth <= 768) {
      sidebar.classList.remove('mobile-open');
    }
  }

  // --- Render tab bar ---
  function renderTabs() {
    tabBar.innerHTML = '';
    openTabs.forEach(function (fileId) {
      var panel = document.getElementById('panel-' + fileId);
      var label = panel ? panel.getAttribute('data-label') : fileId;
      var icon  = panel ? panel.getAttribute('data-icon')  : '';

      var tab = document.createElement('div');
      tab.className = 'tab' + (fileId === activeFile ? ' active' : '');
      tab.setAttribute('data-file', fileId);

      var iconSpan = document.createElement('span');
      iconSpan.className = 'tab-icon';
      iconSpan.textContent = icon;

      var nameSpan = document.createElement('span');
      nameSpan.textContent = label;

      var closeBtn = document.createElement('span');
      closeBtn.className = 'tab-close';
      closeBtn.innerHTML = '&times;';
      closeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        closeTab(fileId);
      });

      tab.appendChild(iconSpan);
      tab.appendChild(nameSpan);
      tab.appendChild(closeBtn);

      tab.addEventListener('click', function () {
        activateTab(fileId);
      });

      tabBar.appendChild(tab);
    });
  }

  // --- Activate tab ---
  function activateTab(fileId) {
    activeFile = fileId;

    // Update tab visuals
    var tabs = tabBar.querySelectorAll('.tab');
    tabs.forEach(function (t) {
      t.classList.toggle('active', t.getAttribute('data-file') === fileId);
    });

    // Show correct panel
    var panels = editorArea.querySelectorAll('.editor-panel');
    panels.forEach(function (p) {
      p.classList.toggle('active', p.id === 'panel-' + fileId);
    });

    // Update tree highlight
    treeFiles.forEach(function (f) {
      f.classList.toggle('active', f.getAttribute('data-file') === fileId);
    });
  }

  // --- Close tab ---
  function closeTab(fileId) {
    var idx = openTabs.indexOf(fileId);
    if (idx === -1) return;

    openTabs.splice(idx, 1);

    if (activeFile === fileId) {
      if (openTabs.length > 0) {
        var nextIdx = Math.min(idx, openTabs.length - 1);
        activeFile = openTabs[nextIdx];
      } else {
        activeFile = null;
      }
    }

    renderTabs();

    if (activeFile) {
      activateTab(activeFile);
    } else {
      // Hide all panels
      var panels = editorArea.querySelectorAll('.editor-panel');
      panels.forEach(function (p) { p.classList.remove('active'); });
      treeFiles.forEach(function (f) { f.classList.remove('active'); });
    }
  }

  // --- Open README.md by default ---
  openFile('readme');
}());
