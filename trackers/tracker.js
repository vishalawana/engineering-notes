(() => {
  const root = document.querySelector('[data-tracker-root]');
  if (!root) return;

  const chapters = [
    {
      subject: 'Java Core',
      chapters: [
        { id: 'streams-methods', title: 'Streams methods', description: 'map, filter, reduce, flatMap, collect, and the operations you use every day.', href: 'notes/java-core/streams-methods.html' },
        { id: 'primitive-streams', title: 'Primitive streams', description: 'IntStream, LongStream, DoubleStream, boxing costs, and numeric pipelines.', href: 'notes/java-core/primitive-streams.html' },
        { id: 'optional', title: 'Optional', description: 'Model absence clearly without turning every value into a chain of guesses.', href: 'notes/java-core/optional.html' },
        { id: 'exceptions', title: 'Exceptions', description: 'Checked versus unchecked exceptions, custom errors, and useful handling boundaries.', href: 'notes/java-core/exceptions.html' },
        { id: 'memory-gc', title: 'Memory & GC', description: 'Stack, heap, references, allocation, and what garbage collection actually reclaims.', href: 'notes/java-core/memory-gc.html' }
      ]
    },
    {
      subject: 'Java Concurrency',
      detail: 'Videos 47–57',
      chapters: [
        { id: 'threads', title: 'Threads', description: 'Thread lifecycle, interruption, visibility, and safe coordination.', href: 'notes/java-concurrency/threads.html' },
        { id: 'locks', title: 'Locks & synchronized', description: 'Intrinsic locks, ReentrantLock, fairness, and avoiding lock hazards.', href: 'notes/java-concurrency/locks.html' },
        { id: 'cas', title: 'CAS & atomics', description: 'Compare-and-set, AtomicInteger, lock-free thinking, and the ABA problem.', href: 'notes/java-concurrency/cas.html' },
        { id: 'executors', title: 'Executors', description: 'Thread pools, queues, shutdown, back pressure, and choosing a pool shape.', href: 'notes/java-concurrency/executors.html' },
        { id: 'completable-future', title: 'CompletableFuture', description: 'Compose asynchronous work, handle errors, and understand execution context.', href: 'notes/java-concurrency/completable-future.html' }
      ]
    },
    {
      subject: 'Collections',
      chapters: [
        { id: 'hashmap-internals', title: 'HashMap internals', description: 'Hashing, buckets, collisions, resizing, tree bins, and the equals/hashCode contract.', href: 'notes/collections/hashmap-internals.html' },
        { id: 'list-set-map', title: 'List / Set / Map', description: 'Choose the right collection by ordering, uniqueness, lookup, and mutation needs.', href: 'notes/collections/list-set-map.html' },
        { id: 'queue-heap', title: 'Queue / Heap', description: 'FIFO work, priority ordering, heaps, and practical queue implementations.', href: 'notes/collections/queue-heap.html' }
      ]
    },
    {
      subject: 'Functional Java',
      chapters: [
        { id: 'functional-programming', title: 'Functional programming in Java', description: 'Existing notebook: functional interfaces, lambdas, primitive specialisations, and composition.', href: 'notes/java-advanced/36-functional-programming.html', defaultProgress: { watched: true, notes: true, code: true, done: true } },
        { id: 'lambdas', title: 'Lambdas', description: 'Capture behaviour as a value and understand what a lambda compiles to conceptually.', href: 'notes/java-advanced/lambdas.html' },
        { id: 'method-references', title: 'Method references', description: 'Use the compact :: syntax when it makes the target method and intent clearer.', href: 'notes/java-advanced/method-references.html' },
        { id: 'streams-architecture', title: 'Streams architecture', description: 'Sources, intermediate operations, terminal operations, laziness, and parallelism.', href: 'notes/java-advanced/streams-architecture.html' }
      ]
    },
    {
      subject: 'System Design',
      chapters: [
        { id: 'kafka-rabbitmq', title: 'Kafka vs RabbitMQ', description: 'Existing notebook: event logs, queues, delivery guarantees, ordering, and practical trade-offs.', href: 'notes/system-design-basics/System%20Design%20Notebook.html', defaultProgress: { watched: true, notes: true, code: true, done: true } },
        { id: 'caching', title: 'Caching strategies', description: 'Cache-aside, invalidation, TTLs, hot keys, and when caching makes a system harder.', href: 'notes/system-design-basics/caching.html' },
        { id: 'database-scaling', title: 'Database scaling', description: 'Indexes, replicas, partitioning, consistency, and the questions to ask before sharding.', href: 'notes/system-design-basics/database-scaling.html' }
      ]
    },
    {
      subject: 'Interview Prep',
      chapters: [
        { id: 'pwc-java-playbook', title: 'PwC Java Interview Playbook', description: 'Existing notebook: four interview rounds, Spring Boot, microservices, coding drills, and answer practice.', href: 'notes/java-interview-exp/PwC%20Java%20Interview%20Playbook.html', defaultProgress: { watched: true, notes: true, code: true, done: true } }
      ]
    }
  ];

  const storageKey = `engineering-notes:${root.dataset.trackerId || 'tracker'}`;
  const prefix = root.dataset.pathPrefix || '';
  let state = readState();
  let activeFilter = 'all';
  let searchTerm = '';

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (error) {
      return {};
    }
  }

  function saveState() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
      // The tracker still works for the current page if storage is unavailable.
    }
  }

  function getProgress(chapter) {
    return { watched: false, notes: false, code: false, done: false, ...(chapter.defaultProgress || {}), ...(state[chapter.id] || {}) };
  }

  function getStatus(progress) {
    if (progress.done) return 'done';
    if (progress.watched || progress.notes || progress.code) return 'progress';
    return 'todo';
  }

  function flatten() {
    return chapters.flatMap(group => group.chapters);
  }

  function findChapter(id) {
    return flatten().find(chapter => chapter.id === id) || { id };
  }

  function matches(chapter) {
    const progress = getProgress(chapter);
    const statusMatches = activeFilter === 'all' || getStatus(progress) === activeFilter;
    const searchable = `${chapter.title} ${chapter.description}`.toLowerCase();
    return statusMatches && searchable.includes(searchTerm);
  }

  function chapterCard(chapter) {
    const progress = getProgress(chapter);
    const status = getStatus(progress);
    const checked = key => progress[key] ? ' checked' : '';
    const labels = [
      ['watched', 'Watched'],
      ['notes', 'Notes revised'],
      ['code', 'Code revised'],
      ['done', 'Done']
    ];
    const checklist = labels.map(([key, label]) => `
      <label class="check-item${progress[key] ? ' is-checked' : ''}">
        <input type="checkbox" data-chapter-id="${chapter.id}" data-progress-key="${key}"${checked(key)}>
        <span class="check-box" aria-hidden="true"></span>
        <span>${label}</span>
      </label>`).join('');
    const statusLabel = status === 'done' ? 'Done' : status === 'progress' ? 'In progress' : 'To do';
    const completed = labels.filter(([key]) => progress[key]).length;

    return `<article class="chapter-card status-${status}">
      <div class="chapter-card-top">
        <span class="status-badge"><span class="status-dot" aria-hidden="true"></span>${statusLabel}</span>
        <span class="check-count">${completed} / 4</span>
      </div>
      <h3>${chapter.title}</h3>
      <p>${chapter.description}</p>
      <a class="chapter-link" href="${prefix}${chapter.href}">Open notebook <span aria-hidden="true">↗</span></a>
      <div class="checklist" aria-label="${chapter.title} revision checklist">${checklist}</div>
    </article>`;
  }

  function render() {
    const content = document.getElementById('tracker-content');
    let visibleCount = 0;
    content.innerHTML = chapters.map(group => {
      const visible = group.chapters.filter(matches);
      if (!visible.length) return '';
      visibleCount += visible.length;
      const done = group.chapters.filter(chapter => getProgress(chapter).done).length;
      const subjectId = group.subject.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
      return `<section class="subject-section" aria-labelledby="subject-${subjectId}">
        <div class="subject-heading">
          <div><h2 id="subject-${subjectId}">${group.subject}</h2><p>${group.detail || 'Build one focused notebook at a time.'}</p></div>
          <span class="subject-progress">${done} / ${group.chapters.length} done</span>
        </div>
        <div class="chapter-grid">${visible.map(chapterCard).join('')}</div>
      </section>`;
    }).join('');

    if (!visibleCount) content.innerHTML = '<div class="empty-state"><h2>No chapters match</h2><p>Try a different search or filter.</p></div>';

    const all = flatten();
    const done = all.filter(chapter => getProgress(chapter).done).length;
    const percent = all.length ? Math.round((done / all.length) * 100) : 0;
    document.getElementById('overall-count').textContent = `${done} / ${all.length} done`;
    document.getElementById('overall-meter-fill').style.width = `${percent}%`;
    document.getElementById('overall-message').textContent = percent === 100 ? 'Everything is complete. Keep the knowledge warm with spaced revision.' : `${percent}% covered. Small, consistent checks beat a giant catch-up session.`;
    bindCheckboxes();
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

  document.querySelectorAll('[data-filter]').forEach(button => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(item => item.classList.toggle('is-active', item === button));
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
