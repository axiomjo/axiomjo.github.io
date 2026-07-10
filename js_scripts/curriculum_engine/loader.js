console.log("🔥 THIS IS LOADER.JS");

window.loadDomain = async function (path) {

    console.log("======== PATH RECEIVED:", path);
    const res = await fetch(path);

    return await res.json();
};