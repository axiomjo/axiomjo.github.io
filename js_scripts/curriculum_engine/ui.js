console.log("============woyyy UI LOADED");
window.start = async function() {
    
   
    const domain = await loadDomain();

    const lookup = buildLookup(domain);

    const app = document.getElementById("app");

    let mastered = new Set();

    console.log("============woyyy data dta LOADED");
    console.log("DOMAIN =", domain);
    console.log("TOPICS =", domain.topics);
    console.log("APP =", document.getElementById("app"));


    function render() {

        app.innerHTML = "";

        domain.topics.forEach(topic => {
             console.log("=========== Processing:", topic.name);

            const div = document.createElement("div");


            const prereqs = topic.prerequisites ?? [];

            const masteredAlready = mastered.has(topic.id);



            const available = prereqs.every(p =>
                mastered.has(p.id)
            );

            if(masteredAlready){

                div.className = "topic-card mastered";

            }
            else if(available){

                div.className = "topic-card available";

            }
            else{

                div.className = "topic-card locked";

            }
            console.log({
                topic: topic.name,
                masteredAlready,
                available,
                prereqs
            });

            const isLocked = !prereqs.every(p =>
                mastered.has(p.id)
            );

            const status =
                masteredAlready
                    ? "✅ Mastered"
                    : available
                        ? "🟢 Available"
                        : "🔒 Locked";


            div.innerHTML = `
                <strong>${topic.name}</strong>
                <br/>
                Status: ${status}
            `;
            div.onclick = () => {

                if (!available) return;

                mastered.add(topic.id);

                console.log("Mastered:", topic.name);

               if (typeof getUnlocked === "function") {
                    console.log("Unlocks:", getUnlocked(topic.id, domain));
                }
                render();
            };

            app.appendChild(div);
        });
    }

    render();
}

start();