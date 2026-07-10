# CURM Engine v2

## Philosophy, Architecture & Engine Specification

---

# 1. Philosophy

CURM (Curriculum Relationship Mapping) is a data-driven curriculum visualization engine.

Its purpose is **not** to display a syllabus in textbook order, but to visualize the conceptual dependency structure of a curriculum.

The engine itself must remain independent from any specific curriculum.

A curriculum becomes compatible with CURM simply by following the published JSON specifications.

---

## Core Principles

### 1. Data-driven

The engine never hardcodes curriculum content.

All curricula are represented as JSON.

Examples include:

* curriculum registries
* subject registries
* domain registries
* topic dependency graphs

Adding a new curriculum should require only new JSON files.

The engine code should remain unchanged.

---

### 2. Engine Agnostic

The engine must never know whether it is rendering:

* Kurikulum Merdeka
* Cambridge
* IB
* University Courses
* Corporate Training
* Personal Learning Roadmaps

The engine only understands CURM specifications.

---

### 3. Separation of Concerns

Every module has one responsibility.

Every module should have exactly one reason to change.

---

### 4. Registry-driven Navigation

Navigation is generated from registry files.

The UI should never manually hardcode:

* curriculum buttons
* subject buttons
* domain buttons

Navigation must be generated dynamically.

---

### 5. Open Specification

Any person should be able to build a compatible curriculum simply by following the published JSON specifications.

No engine modifications should be necessary.

---

# 2. High-Level Architecture

```
JSON Data
    │
    ▼
Registry
    │
    ▼
Loader
    │
    ▼
Dependency Engine
    │
    ▼
Mastery Engine
    │
    ▼
Viewer
    │
    ▼
Navigation
    │
    ▼
HTML
```

The architecture intentionally separates data, algorithms, rendering, and interaction.

---

# 3. Folder Structure

```
curriculum/
    ...

js_scripts/
    curriculum_engine/

        app.js

        loader.js

        registry.js

        graph.js

        mastery.js

        viewer.js

        navigation.js
```

---

# 4. Engine Responsibilities

---

## app.js

### Purpose

Application entry point.

Coordinates every engine module.

### Responsibilities

* Start CURM
* Load registries
* Initialize navigation
* Load initial graph
* Connect modules together

### Never Responsible For

* Rendering
* Graph algorithms
* Fetching JSON
* Navigation logic

---

## loader.js

### Purpose

Load JSON resources.

### Responsibilities

* fetch()
* JSON parsing
* error handling
* cache management (future)

### Public API

```
loadJSON(path)

loadDomain(path)

loadRegistry(path)
```

### Never Responsible For

* Rendering
* Unlock logic
* Graph traversal

---

## registry.js

### Purpose

Discover available curricula.

### Responsibilities

* Load curriculum registry
* Load subject registry
* Load domain registry

### Public API

```
getCurricula()

getSubjects(curriculum)

getDomains(curriculum, subject)
```

### Never Responsible For

* Graph rendering
* Topic traversal

---

## graph.js

### Purpose

Graph algorithms.

### Responsibilities

* Build lookup tables
* Dependency traversal
* Unlock discovery
* Reverse dependencies
* Topological ordering
* Dependency depth

### Public API

```
buildLookup(domain)

getUnlocked()

getDependents()

topologicalSort()

dependencyDepth()
```

### Never Responsible For

* HTML
* CSS
* Events
* Navigation

---

## mastery.js

### Purpose

Learning state.

### Responsibilities

Maintain learner progress.

Track:

* mastered
* available
* locked
* recommended

### Public API

```
master(topic)

unmaster(topic)

isMastered()

isAvailable()

reset()
```

### Never Responsible For

Rendering.

---

## viewer.js

### Purpose

Visualize curriculum.

### Responsibilities

Draw:

* topic cards
* dependency arrows
* mastery colors
* animations

### Public API

```
showGraph(domain)

render()

clear()

redraw()
```

### Never Responsible For

Fetching data.

---

## navigation.js

### Purpose

User navigation.

### Responsibilities

Respond to:

* dropdowns
* tabs
* buttons
* URLs
* search

Then request:

```
load graph

↓

viewer.show()
```

### Never Responsible For

Graph algorithms.

---

# 5. Engine Dependency Rules

The dependency direction is strictly one-way.

```
app

↓

navigation

↓

registry

↓

loader

↓

graph

↓

mastery

↓

viewer
```

Lower layers never call upper layers.

Example:

viewer.js must never call loader.js.

Instead:

app.js coordinates them.

---

# 6. Data Contracts

Modules communicate only through well-defined objects.

Example Domain Object

```
{
    domain,
    topics
}
```

Example Topic

```
{
    id,
    name,
    prerequisites
}
```

No module should rely on hidden properties.

---

# 7. Viewer Philosophy

The viewer is intentionally "dumb."

Given a valid domain object:

```
showGraph(domain)
```

it should display it.

The viewer should never know:

* which curriculum
* which subject
* where JSON came from

---

# 8. Navigation Philosophy

Navigation chooses data.

Viewer displays data.

These responsibilities must remain separate.

Today navigation may be a dropdown.

Tomorrow it may become:

* cards
* tabs
* URL routing
* search

Viewer code should remain unchanged.

---

# 9. Registry Philosophy

Registries describe available resources.

They are indexes.

They never contain dependency information.

Dependency information belongs inside graph JSON.

---

# 10. Design Goals

The engine should be:

* reusable
* extensible
* deterministic
* data-driven
* curriculum-independent
* easy to document
* easy to test

---

# 11. Long-Term Vision

CURM should eventually support any knowledge domain.

Examples include:

* school curricula
* university degrees
* robotics learning paths
* programming roadmaps
* corporate training
* certification pathways

without requiring engine modifications.

Only new data specifications should be required.

# 12. current project structure

curriculum_engine/

    app.js
    loader.js
    registry.js

    graph/
        dependency.js
        lookup.js
        mastery.js

    viewer/
        graphViewer.js
        topicCard.js
        arrowRenderer.js

    navigation/
        curriculumSelector.js
        subjectSelector.js
        domainSelector.js

    utils/
        events.js
