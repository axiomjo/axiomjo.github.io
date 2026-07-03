function buildLookup(domain) {

    const map = {};

    domain.topics.forEach(t => {
        map[t.id] = t;
    });

    return map;
}


// Get all prerequisites recursively
function getPrerequisites(topicId, lookup, visited = new Set()) {

    const topic = lookup[topicId];

    if (!topic || !topic.prerequisites) return [];

    for (const pre of topic.prerequisites) {

        if (!visited.has(pre.id)) {

            visited.add(pre.id);

            getPrerequisites(pre.id, lookup, visited);
        }
    }

    return [...visited];
}


// Find unlocked topics
function getUnlocked(topicId, domain) {

    return domain.topics.filter(t =>
        t.prerequisites.some(p => p.id === topicId)
    );
}