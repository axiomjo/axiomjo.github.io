window.loadDomain = async function () {

    const res = await fetch(
        "curriculum/kurikulum_merdeka/matematika/domain/D-MTH-003-SEQUENCES.json"
    );

    return await res.json();
};