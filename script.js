function nextPage(pageId) {
    const pages = ['page1', 'page2', 'page3', 'page4'];
    pages.forEach(id => {
        document.getElementById(id).style.display = 'none';
    });
    document.getElementById(pageId).style.display = 'block';
}

function playKiss() {
    const audio = document.getElementById('kissAudio');
    audio.load(); // make sure it loads
    audio.play().catch(() => {
        alert("Click the button again if the sound doesn’t play 💕");
    });

    // Move to next page after 3 seconds (adjust if your audio is longer)
    setTimeout(() => {
        nextPage('page4');
    }, 3000);
}
