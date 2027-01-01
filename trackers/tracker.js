(() => {
  const root = document.querySelector('[data-tracker-root]');

  const videoIds = [
    'LBqE4YOvhyc', 'pdS8_smlsXA', 'NtmULLvsABc', 'iV8hy9DdKFM',
    'QpWha2cLS1c', 'Tdq4fmDCJH8', 'cdNhXVb5j7o', 'd6hNDJrj1bw',
    'ajNs-dylWIM', 'Qg73uiG9b6A', 'IhtjMWXwNCc', 'tmXD7Kzun54',
    'RADpqk79IzQ', '7yd5qO2TPr0', 'Lyg4ZcrjUBw', 'jfLpzL1VW7Q',
    '-L9BcU6Xk2c', 'crVwHNW-fX8', '0LaBK28_470', 'yfMWLZGEPwo',
    'vgQVz5OdFws', '541Zpv6sOKo', 'oXhy5dT-0Qs', 'YLLFHuStkW8',
    'N0b8lRXtK_Y', 'JcAD9a22Rks', 'Y7X_ReDF3x8', 'Opb2q2WSyes',
    'mW2OO6d6_BE', 'LVwpxEZ6uMQ', 'cazzzwdLAkQ', 'OfNtIOGDqzY',
    'kzZ1TlGTWmY', 'b1Uj_2MPBwA', 'zj0-JIc5oPw', 'uUo7AV02vJM',
    '0V-w2BywAM0', 'IsC0Ms2iFi8', '-jHyDEXHr_U', 'xqfOH5EA8xo',
    'Q75kCaNa35Y', 'zrtVQ1ev_0w', 'mJg9iQZJEpw', 'xTxscoajikw',
    'kjETbH63Pco', 'b2HSqC0RGsM', 'fyAW0W526RM', 'cVRdeQFP5IM',
    'ZPxJby0GeOQ', 'lrrdN_c0HQ4', 'k9sURAu0xT8', 'EZS19NLnsvc',
    'JW6-TCU0iS4', 'ujF2gNsCfBE', '2nBJPpERul4', 'VPtaTUSaBOM',
    'FGN225TiXaE',
  ];

  const episode = (number, title, sourceStatus, duration, views, notes = '', revise = '', sourceNote = '', href = '') => ({
    id: `episode-${number}`,
    number,
    title,
    sourceStatus,
    duration,
    views,
    notes,
    revise,
    sourceNote,
    href,
    videoId: videoIds[number - 1] || '',
    defaultProgress: {
      watched: sourceStatus === 'Watched' || sourceStatus === 'Re-watch',
      notes: notes === 'DONE',
      code: false,
      done: revise === 'Done'
    }
  });

  const chapters = [
    {
      subject: 'Java Foundations',
      detail: 'Episodes 1–11 · language basics, control flow, arrays, and methods',
      chapters: [
        episode(1,  'Introduction to JAVA | Java Full Course for Beginners in 2026', 'Watched', '59:07', '976k', 'DONE'),
        episode(2,  'Write Your First JAVA Program | JVM, JDK & JRE Explained | JSE vs JEE vs JME', 'Watched', '41:34', '157k', 'DONE'),
        episode(3,  'Java Variables & Data Types Explained | Identifiers, Literals, Keywords', 'Watched', '1:06:43', '142k', 'DONE'),
        episode(4,  'How Java Stores Negative & Floating Point Numbers', 'Watched', '57:55', '83k', 'DONE', '', '', 'notes/java-basics/episode-4-negative-floating-point.html'),
        episode(5,  'Java Type Conversions & Type Promotions Explained | Casting in Java', 'Watched', '36:43', '65k', 'DONE'),
        episode(6,  'Java Operators | Arithmetic + Unary + Logical + Bitwise + Assignment Operators', 'Watched', '2:08:10', '81k', 'DONE'),
        episode(7,  'Java Conditional Statements | If, If-Else, If-Else-If Ladder, Switch Explained', 'Watched', '1:21:29', '55k', 'DONE'),
        episode(8,  'Java Loops & Jump Statements | for, while, do-while, break, continue Explained', 'Watched', '1:25:07', '51k', 'DONE'),
        episode(9,  'Introduction to Arrays | Declaration, Initialization, Traversal | String Intro', 'Watched', '1:47:01', '83k', 'DONE'),
        episode(10, 'How Arrays work in Java | Heap, Contiguous Storage, Random Access', 'Watched', '54:03', '42k', 'DONE'),
        episode(11, 'Java Functions Deep Dive | Recursion | Method Overloading', 'Watched', '1:24:50', '59k', 'DONE'),
      ]
    },
    {
      subject: 'Object-Oriented Java',
      detail: 'Episodes 12–24 · classes, objects, inheritance, interfaces, and core types',
      chapters: [
        episode(12, 'Object Oriented Programming in Java | Classes, Objects, new Keyword', 'Watched', '1:05:11', '266k', 'DONE'),
        episode(13, 'Constructors in Java | Constructor Chaining, Overloading & this', 'Re-watch', '58:02', '93k', 'DONE', '', '', 'notes/java-oop/episode-13-constructors.html'),
        episode(14, 'Objects Deep Dive | Size, Call by Value vs Reference | Shallow vs Deep Copy', 'Watched', '44:21', '58k', 'DONE', 'Done', '', 'notes/java-oop/episode-14-object-deep-dive.html'),
        episode(15, 'Static & Final in Java | Static Methods, Blocks & String[] args', 'Watched', '45:28', '54k', 'DONE', 'Done', '', 'notes/java-oop/episode-15-static-final.html'),
        episode(16, 'Encapsulation & Inheritance in Java | Java Packages & Super Keyword', 'Watched', '1:38:02', '89k', 'DONE', '', '', 'notes/java-oop/episode-16-encapsulation-inheritance.html'),
        episode(17, 'Abstraction & Polymorphism in Depth | Abstract Class vs Interfaces', 'Re-watch', '1:28:01', '72k', 'DONE', '', '', 'notes/java-oop/episode-17-abstraction-polymorphism.html'),
        episode(18, 'AutoBoxing, Abstract classes & POJOs | Why only one public class in java file', 'Re-watch', '1:12:01', '43k', 'DONE', '', '', 'notes/java-oop/episode-18-autoboxing-pojo.html'),
        episode(19, 'Java Nested Classes | Static Nested, Inner, Local & Anonymous Classes', 'Re-watch', '1:20:58', '42k', 'DONE', '', '', 'notes/java-oop/episode-19-nested-classes.html'),
        episode(20, 'Java I/O Deep Dive | InputStreams, System.in, Scanner vs BufferedReader', 'Re-watch', '1:11:13', '45k', 'DONE', '', '', 'notes/java-oop/episode-20-java-io.html'),
        episode(21, 'Immutable Classes in Java | How to Create Immutable Objects', 'Re-watch', '35:04', '22k', 'DONE', '', '', 'notes/java-oop/episode-21-immutable-classes.html'),
        episode(22, 'Most Important Class in Java | Object Class (equals, hashCode, toString)', 'Watched', '1:07:31', '34k', 'DONE', '', '', 'notes/java-oop/episode-22-object-class.html'),
        episode(23, 'Java Enums | Why Not Use int/String for Constants?', 'Watched', '1:12:09', '23k', 'DONE', '', '', 'notes/java-oop/episode-23-enums.html'),
        episode(24, 'Java Interfaces Deep Dive | Default Methods, Functional, Marker Interfaces', 'Watched', '59:55', '33k', 'DONE', '', '', 'notes/java-oop/episode-24-interfaces-deep-dive.html'),
      ]
    },
    {
      subject: 'Strings, Generics & Collections',
      detail: 'Episodes 25–36 · strings, generic types, collection APIs, and heaps',
      chapters: [
        episode(25, 'Java Strings | String Pool, Immutability, Internals', 'To Do', '1:08:59', '33k', 'DONE', '', '', 'notes/java-collections/episode-25-strings.html'),
        episode(26, 'Java Strings Part 2 | All String Methods + StringBuilder vs StringBuffer', 'To Do', '1:15:55', '26k', 'DONE', '', '', 'notes/java-collections/episode-26-string-methods-builder.html'),
        episode(27, 'Java Generics Deep Dive | Bounded Types using extends', 'Watched', '1:05:08', '127k', 'DONE', '', '', 'notes/java-collections/episode-27-generics-type-safety.html'),
        episode(28, 'Wildcards in Generics | ?, ? extends, ? super', 'Watched', '1:22:24', '31k', 'DONE', '', '', 'notes/java-collections/episode-28-generics-wildcards.html'),
        episode(29, 'Java Collection Framework Explained | Data Structures + Complete Hierarchy', 'Watched', '1:15:58', '55k', 'DONE'),
        episode(30, 'Iterable Interface in Java | Why Iterator Exists? | For-Each Loop', 'Watched', '1:16:01', '29k', 'DONE'),
        episode(31, 'Java Collection Interface Deep Dive | Methods & Internals', 'Watched', '29:15', '17k', 'DONE'),
        episode(32, 'Java List Interface Deep Dive | ArrayList, LinkedList, Vector, Stack', 'Watched', '44:38', '23k', 'DONE'),
        episode(33, 'Set & Map Interface in Java | Internal Working of HashMap, HashSet & TreeMap', 'Watched', '1:37:28', '32k', 'DONE'),
        episode(34, 'Set & Map Methods Explained | EnumMaps, IdentityHashMaps & More', 'Watched', '1:11:20', '17k', 'DONE'),
        episode(35, 'Java Queue Interface Deep Dive | PriorityQueue & Heap Explained', 'Watched', '1:17:25', '18k', 'DONE'),
        episode(36, 'Comparable Interface in Java | Collections class | Comparing Objects', 'Watched', '44:35', '15k', 'DONE'),
      ]
    },
    {
      subject: 'Functional Java & Streams',
      detail: 'Episodes 37–46 · lambdas, functional interfaces, streams, Optional, exceptions, and memory',
      chapters: [
        episode(37, 'Java Lambdas & Functional Interfaces | Comparator Interface', 'Watched', '49:38', '29k', 'DONE', '', '', 'notes/java-advanced/37-functional-programming.html'),
        episode(38, 'Lambdas & Functional Interface Deep Dive | Method References & Composition', 'Watched', '1:55:09', '25k', 'DONE', '', '', 'notes/java-advanced/37-functional-programming.html'),
        episode(39, 'Introduction to Java Streams | Creation & Architecture', 'Watched', '1:03:20', '32k', 'DONE', '', '', 'notes/java-advanced/38-streams.html'),
        episode(40, 'Java Stream Methods Deep Dive | All Intermediate & Terminal Operations', 'To Do', '1:00:12', '19k', '', '', '', 'notes/java-advanced/39-stream-methods.html'),
        episode(41, 'Java Optional Explained from Scratch | All Methods + Streams Integration', 'To Do', '1:16:34', '15k', '', '', '', 'notes/java-advanced/40-optional.html'),
        episode(42, 'Parallel Streams in Java Explained | Primitive Optional Classes', 'To Do', '42:35', '9.7k', '', '', '', 'notes/java-advanced/41-parallel-streams.html'),
        episode(43, 'Java Exception Handling from scratch | Exceptions vs Errors', 'To Do', '55:46', '49k', '', '', '', 'notes/java-advanced/42-exception-handling.html'),
        episode(44, 'Exception Hierarchy Deep Dive | throw vs throws | Custom Exceptions', 'To Do', '1:05:23', '25k', '', '', '', 'notes/java-advanced/43-exception-hierarchy.html'),
        episode(45, 'Java Memory Management Explained in Depth | Stack, Heap, Method Area & PC', 'To Do', '1:04:10', '36k', '', '', '', 'notes/java-advanced/44-memory-management.html'),
        episode(46, 'Java Heap Memory Deep Dive | Garbage Collection Algorithms Explained', 'To Do', '1:02:53', '23k', '', '', '', 'notes/java-advanced/45-heap-gc.html'),
      ]
    },
    {
      subject: 'Java Concurrency',
      detail: 'Episodes 47–57 · threads, locks, atomics, executors, and asynchronous work',
      chapters: [
        episode(47, 'Introduction to Multithreading in Java | Process vs Thread', 'Watched', '51:38', '158k', '', '', '', 'notes/java-advanced/46-multithreading-intro.html'),
        episode(48, 'Java Thread Creation & Lifecycle Explained from Scratch', 'To Do', '1:01:00', '43k', '', '', '', 'notes/java-advanced/47-thread-lifecycle.html'),
        episode(49, 'Thread Methods | sleep, join, yield, interrupt, isAlive, priority & more', 'To Do', '39:05', '25k', '', '', '', 'notes/java-advanced/48-thread-methods.html'),
        episode(50, 'Problems in Multithreading | Race Condition, Visibility, Ordering Explained', 'To Do', '55:54', '23k', '', '', '', 'notes/java-advanced/49-multithreading-problems.html'),
        episode(51, 'Monitor Locks in Java | Synchronized Keyword, Static Sync & Custom Locks', 'To Do', '47:57', '21k', '', '', '', 'notes/java-advanced/50-monitor-locks.html'),
        episode(52, 'Inter Thread Communication in Java | wait(), notify(), notifyAll() Deep Dive', 'To Do', '1:03:17', '22k', '', '', '', 'notes/java-advanced/51-inter-thread-communication.html'),
        episode(53, 'Java Locks | ReentrantLock, ReadWriteLock, StampedLock, Semaphore & Condition', 'To Do', '1:20:05', '24k', '', '', '', 'notes/java-advanced/52-java-locks.html'),
        episode(54, 'Lock-Free Concurrency in Java | AtomicVariables & CAS Explained', 'To Do', '49:07', '15k', '', '', '', 'notes/java-advanced/53-lock-free-cas.html'),
        episode(55, 'Lock-Free Concurrency in Java - 2 | CAS Retry, Compare-and-Swap & ABA Problem', 'To Do', '31:29', '11k', '', '', '', 'notes/java-advanced/54-lock-free-cas-2.html'),
        episode(56, 'Executor Framework Deep Dive | ThreadPool, Future & Callable', 'To Do', '1:19:14', '44k', '', '', '', 'notes/java-advanced/55-executor-framework.html'),
        episode(57, 'CompletableFuture, Fork-Join Pool, ThreadLocal & Virtual Threads', 'To Do', '1:22:18', '50k', '', '', '', 'notes/java-advanced/56-completablefuture-virtual-threads.html'),
      ]
    },
  ];

  window.javaCourse = { chapters, storageKey: 'engineering-notes:tech-j-new' };
  if (!root) return;

  const storageKey = `engineering-notes:${root.dataset.trackerId || 'tracker'}`;
  const pathPrefix = root.dataset.pathPrefix || '';
  const subjectStorageKey = `${storageKey}:subjects`;
  const starredKey = `${storageKey}:starred`;

  let state = readState();
  let collapsedSubjects = readSubjectState();
  let starredEpisodes = readStarred();
  let activeFilters = new Set(['all']);
  let searchTerm = '';

  function readState() {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; }
  }
  function saveState() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }
  function readSubjectState() {
    try { return JSON.parse(localStorage.getItem(subjectStorageKey)) || {}; } catch { return {}; }
  }
  function saveSubjectState() {
    try { localStorage.setItem(subjectStorageKey, JSON.stringify(collapsedSubjects)); } catch {}
  }
  function readStarred() {
    try { return JSON.parse(localStorage.getItem(starredKey)) || {}; } catch { return {}; }
  }
  function saveStarred() {
    try { localStorage.setItem(starredKey, JSON.stringify(starredEpisodes)); } catch {}
  }

  const tagsKey = `${storageKey}:tags`;
  let episodeTags = readTags();
  function readTags() {
    try { return JSON.parse(localStorage.getItem(tagsKey)) || {}; } catch { return {}; }
  }
  function saveTags() {
    try { localStorage.setItem(tagsKey, JSON.stringify(episodeTags)); } catch {}
  }

  function flatten() {
    return chapters.flatMap(group => group.chapters);
  }
  function findChapter(id) {
    return flatten().find(c => c.id === id) || { id };
  }
  function getProgress(chapter) {
    return { watched: false, notes: false, code: false, done: false, ...(chapter.defaultProgress || {}), ...(state[chapter.id] || {}) };
  }
  function getStatus(progress) {
    if (progress.done) return 'done';
    if (progress.watched || progress.notes || progress.code) return 'progress';
    return 'todo';
  }
  function isMastered(progress) {
    return !!(progress.watched && progress.notes && progress.code && progress.done);
  }

  function matches(chapter) {
    const searchable = `${chapter.number} ${chapter.title} ${chapter.sourceStatus} ${chapter.sourceNote}`.toLowerCase();
    if (!searchable.includes(searchTerm)) return false;
    if (activeFilters.has('all')) return true;
    const progress = getProgress(chapter);
    const status = getStatus(progress);
    const statusFilters = [...activeFilters].filter(f => ['todo', 'progress', 'done'].includes(f));
    const statusMatch = statusFilters.length === 0 || statusFilters.includes(status);
    const starredMatch = !activeFilters.has('starred') || !!starredEpisodes[chapter.id];
    const tags = episodeTags[chapter.id] || [];
    const reviseMatch = !activeFilters.has('revise') || tags.includes('revise');
    const indepthMatch = !activeFilters.has('indepth') || tags.includes('indepth');
    return statusMatch && starredMatch && reviseMatch && indepthMatch;
  }

  function chapterCard(chapter) {
    const progress = getProgress(chapter);
    const status = getStatus(progress);
    const mastered = isMastered(progress);
    const isStarred = !!starredEpisodes[chapter.id];
    const tags = episodeTags[chapter.id] || [];
    const hasRevise = tags.includes('revise');
    const hasIndepth = tags.includes('indepth');

    const labels = [['watched', 'Watched'], ['notes', 'Notes revised'], ['code', 'Code revised'], ['done', 'Done']];
    const checklist = labels.map(([key, label]) => `
      <label class="check-item${progress[key] ? ' is-checked' : ''}">
        <input type="checkbox" data-chapter-id="${chapter.id}" data-progress-key="${key}"${progress[key] ? ' checked' : ''}>
        <span class="check-box" aria-hidden="true"></span>
        <span>${label}</span>
      </label>`).join('');

    const statusLabel = mastered ? '✓ Boss' : status === 'done' ? 'Done' : status === 'progress' ? 'In progress' : 'To do';
    const completed = labels.filter(([key]) => progress[key]).length;
    const sourceNote = chapter.sourceNote ? `<p class="source-note"><strong>Note:</strong> ${chapter.sourceNote}</p>` : '';

    const tagPills = (hasRevise || hasIndepth) ? `<div class="episode-tags">
      ${hasRevise ? '<span class="ep-tag ep-tag-revise">↩ Revise</span>' : ''}
      ${hasIndepth ? '<span class="ep-tag ep-tag-indepth">📖 In-depth</span>' : ''}
    </div>` : '';

    const tagButtons = `<div class="tag-btns">
      <button class="tag-btn${hasRevise ? ' is-tagged tag-btn-revise' : ''}" type="button" data-tag-id="${chapter.id}" data-tag-type="revise" title="${hasRevise ? 'Remove' : 'Mark: needs revision'}">↩ Revise</button>
      <button class="tag-btn${hasIndepth ? ' is-tagged tag-btn-indepth' : ''}" type="button" data-tag-id="${chapter.id}" data-tag-type="indepth" title="${hasIndepth ? 'Remove' : 'Mark: needs in-depth study'}">📖 In-depth</button>
    </div>`;

    return `<article class="chapter-card status-${status}${mastered ? ' is-mastered' : ''}${isStarred ? ' is-starred' : ''}">
      <div class="card-main">
        <div class="card-header-row">
          <p class="episode-number">Episode ${chapter.number}</p>
          <div class="card-actions">
            <a class="card-action-btn watch-btn" href="https://www.youtube.com/watch?v=${chapter.videoId}" target="_blank" rel="noopener" aria-label="Watch episode ${chapter.number} on YouTube" title="Watch on YouTube">▶</a>
            <button class="card-action-btn star-btn${isStarred ? ' is-starred' : ''}" type="button" data-star-id="${chapter.id}" aria-label="${isStarred ? 'Unstar' : 'Star'} episode ${chapter.number}" aria-pressed="${String(isStarred)}">★</button>
          </div>
        </div>
        <h3>${chapter.title}</h3>
        <div class="episode-meta"><span class="source-status source-${chapter.sourceStatus.toLowerCase().replace(/[^a-z]+/g, '-')}">${chapter.sourceStatus}</span><span>${chapter.duration}</span><span>${chapter.views} views</span></div>
        ${chapter.notes ? `<p class="source-record">Notes: <strong>${chapter.notes}</strong>${chapter.revise ? ` · Revise: <strong>${chapter.revise}</strong>` : ''}</p>` : ''}
        ${sourceNote}
        ${tagPills}
        ${chapter.href ? `<a class="chapter-link" href="${pathPrefix}${chapter.href}">Open notebook <span aria-hidden="true">↗</span></a>` : ''}
      </div>
      <div class="card-aside">
        <span class="status-badge${mastered ? ' status-badge-mastered' : ''}"><span class="status-dot" aria-hidden="true"></span>${statusLabel}</span>
        <span class="check-count">${completed} / 4</span>
        <div class="checklist" aria-label="Episode ${chapter.number} revision checklist">${checklist}</div>
        ${tagButtons}
      </div>
    </article>`;
  }

  function render() {
    const content = document.getElementById('tracker-content');
    let visibleCount = 0;
    content.innerHTML = chapters.map(group => {
      const visible = group.chapters.filter(matches);
      if (!visible.length) return '';
      visibleCount += visible.length;
      const done = group.chapters.filter(c => getProgress(c).done).length;
      const total = group.chapters.length;
      const percent = total ? Math.round(done / total * 100) : 0;
      const subjectId = group.subject.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      const isCollapsed = collapsedSubjects[subjectId] === true;
      return `<section class="subject-section${isCollapsed ? ' is-collapsed' : ''}" aria-labelledby="subject-${subjectId}">
        <div class="subject-heading">
          <div><h2 id="subject-${subjectId}">${group.subject}</h2><p>${group.detail}</p></div>
          <div class="subject-heading-actions">
            <div class="subject-stat">
              <span class="subject-progress">${done} / ${total} done</span>
              <div class="subject-bar" aria-hidden="true"><span style="width:${percent}%"></span></div>
            </div>
            <button class="subject-toggle" type="button" data-subject-id="${subjectId}" aria-expanded="${!isCollapsed}">${isCollapsed ? 'Expand' : 'Collapse'}</button>
          </div>
        </div>
        <div class="chapter-grid">${visible.map(chapterCard).join('')}</div>
      </section>`;
    }).join('');

    if (!visibleCount) {
      content.innerHTML = '<div class="empty-state"><h2>No episodes match</h2><p>Try a different search or filter.</p></div>';
    }

    const all = flatten();
    const done = all.filter(c => getProgress(c).done).length;
    const percent = all.length ? Math.round((done / all.length) * 100) : 0;
    document.getElementById('overall-count').textContent = `${done} / ${all.length} done`;
    document.getElementById('overall-meter-fill').style.width = `${percent}%`;
    document.getElementById('overall-message').textContent = percent === 100
      ? 'Everything is complete. Keep the knowledge warm with spaced revision.'
      : `${percent}% of the series is fully revised. Small, consistent checks beat a giant catch-up session.`;

    bindCheckboxes();
    bindSubjectToggles();
    bindStarButtons();
    bindTagButtons();
  }

  function bindCheckboxes() {
    root.querySelectorAll('[data-progress-key]').forEach(input => {
      input.addEventListener('change', event => {
        const { chapterId, progressKey } = event.target.dataset;
        state[chapterId] = { ...getProgress(findChapter(chapterId)), [progressKey]: event.target.checked, updatedAt: new Date().toISOString() };
        saveState();
        render();
      });
    });
  }

  function bindSubjectToggles() {
    root.querySelectorAll('[data-subject-id]').forEach(button => {
      button.addEventListener('click', () => {
        const subjectId = button.dataset.subjectId;
        collapsedSubjects[subjectId] = collapsedSubjects[subjectId] !== true;
        saveSubjectState();
        render();
      });
    });
  }

  function bindStarButtons() {
    root.querySelectorAll('[data-star-id]').forEach(button => {
      button.addEventListener('click', () => {
        const id = button.dataset.starId;
        if (starredEpisodes[id]) {
          delete starredEpisodes[id];
        } else {
          starredEpisodes[id] = true;
        }
        saveStarred();
        render();
      });
    });
  }

  function bindTagButtons() {
    root.querySelectorAll('[data-tag-type]').forEach(button => {
      button.addEventListener('click', () => {
        const { tagId, tagType } = button.dataset;
        const tags = episodeTags[tagId] ? [...episodeTags[tagId]] : [];
        const idx = tags.indexOf(tagType);
        if (idx >= 0) tags.splice(idx, 1); else tags.push(tagType);
        if (tags.length) episodeTags[tagId] = tags; else delete episodeTags[tagId];
        saveTags();
        render();
      });
    });
  }

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      if (filter === 'all') {
        activeFilters = new Set(['all']);
      } else {
        activeFilters.delete('all');
        if (activeFilters.has(filter)) {
          activeFilters.delete(filter);
          if (activeFilters.size === 0) activeFilters.add('all');
        } else {
          activeFilters.add(filter);
        }
      }
      document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.classList.toggle('is-active', activeFilters.has(btn.dataset.filter));
      });
      render();
    });
  });

  document.getElementById('chapter-search').addEventListener('input', event => {
    searchTerm = event.target.value.trim().toLowerCase();
    render();
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (!window.confirm('Reset all checklist progress for this tracker?')) return;
    state = {};
    saveState();
    render();
  });

  render();
})();
