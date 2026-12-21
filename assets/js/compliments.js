function hearts(){
    const creat = document.createElement('div');
    creat.classList.add('hearts');
    creat.innerHTML = '💓';

    creat.style.left = Math.random() * 100 + 'vw';
    creat.style.animationDuration = Math.random() * 3 + 2  + 's';

    document.body.appendChild(creat)
    setTimeout(() => {
        creat.remove();
    }, 3000);
}

setInterval(hearts, 100);

async function scrollToBottom() {
    const track = document.querySelector('.screens__track');
    track.querySelector('.container').inert = true;
    track.classList.add('is-revealed');
    await Promise.allSettled(track.getAnimations().map(animation => animation.finished));
    track.querySelector('.chori-chori').inert = false;
    document.getElementById('btn').focus({ preventScroll: true });
}
