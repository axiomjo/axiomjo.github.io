console.log("============woyyy UI LOADED");

window.start = async function () {

    // ===============================
    // Available graphs
    // ===============================

    const GRAPHS = {

        merdeka:
            "../curriculum/kurikulum_merdeka/matematika/domain/D-MTH-003-SEQUENCES.json",

        apaini:
            "../curriculum/microsoft_open_source/iot/domain/IOT-ALL.json",

        english:
            "../curriculum/english/english_curriculum_domain.json",

    };

    // ===============================
    // UI references
    // ===============================

    const selector = document.getElementById("curriculumSelect");

    const app = document.getElementById("app");

    let mastered = new Set();

    // ===============================
    // Load initial graph
    // ===============================

    let domain = await loadDomain(GRAPHS[selector.value]);

    let lookup = buildLookup(domain);

    console.log("DOMAIN =", domain);

    // ===============================
    // Switch curriculum
    // ===============================

    selector.onchange = async () => {

        mastered.clear();

        domain = await loadDomain(
            GRAPHS[selector.value]
        );

        lookup = buildLookup(domain);

        console.log("Switched to:", selector.value);

        render();

    };

    // ===============================
    // Render
    // ===============================

    function render() {

        app.innerHTML = "";

        // ---------- Header ----------
        const header = document.createElement("div");

        header.className = "curriculum-header";

        header.innerHTML = `
            <h2>${domain.domain.name}</h2>

            <p>
                ${domain.domain.curriculum}
                •
                ${domain.domain.subject}
                •
                Grade ${domain.domain.grade}
            </p>

            <small>${domain.domain.source}</small>
        `;

        app.appendChild(header);

        // ---------- Topic cards ----------
        domain.topics.forEach(topic => {

            const div = document.createElement("div");

            const prereqs =
                topic.prerequisites ?? [];

            const masteredAlready =
                mastered.has(topic.id);

            const available =
                prereqs.every(p =>
                    mastered.has(p.id)
                );

            if (masteredAlready) {

                div.className =
                    "topic-card mastered";

            }
            else if (available) {

                div.className =
                    "topic-card available";

            }
            else {

                div.className =
                    "topic-card locked";

            }

            const status =
                masteredAlready
                    ? "✅ Mastered"
                    : available
                        ? "🟢 Available"
                        : "🔒 Locked";

            div.innerHTML = `
                <strong>${topic.name}</strong>
                <br>
                Status: ${status}
            `;

            div.onclick = () => {

                if (!available) return;

                mastered.add(topic.id);

                console.log("Mastered:", topic.name);

                if (typeof getUnlocked === "function") {

                    console.log(
                        "Unlocks:",
                        getUnlocked(topic.id, domain)
                    );

                }

                render();

            };

            app.appendChild(div);

        });

    }

    render();

};

start();