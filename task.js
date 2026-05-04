document.querySelectorAll('.rotator').forEach(cont => {
    const elements = cont.querySelectorAll('.rotator__case')
    const rotate= (() => {
    let index = 0;
    return()=>{
        elements.forEach(el => el.classList.remove('rotator__case_active'))
        elements[index].classList.add('rotator__case_active');
        index = (index + 1) % elements.length;
    };
    })();
    rotate();
    setInterval(rotate,1000);
})

