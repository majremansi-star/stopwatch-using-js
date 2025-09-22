var minsecText = document.querySelector('#min-sec')
var miliText = document.querySelector('#mili')
var btnStart=document.querySelector('#btn-start')
var btnLaps=document.querySelector('#btn-laps')
var lapscontainer = document.querySelector('.container .laps-container')
var laps=[]

btnLaps.setAttribute('disabled' , false)
var  miliSeconds=0,seconds=0,minutes=0
var stopwatch=null

btnStart.addEventListener('click',()=>{
    if(btnStart.innerHTML === 'Start'){
        btnStart.innerHTML ='Stop'
        btnStart.classList.add('stop')
        btnLaps.removeAttribute('disabled')
    
        stopwatch= setInterval(()=>{
            miliSeconds += 50
            if(miliSeconds >= 1000){
                miliSeconds = 0
                seconds +=1
            }
            if(seconds >59){
                seconds = 0
                minutes +=1
            }
            let miliStr = Number( miliSeconds/10) <10 ? `0${Number.parseInt(miliSeconds/10)}` : Number.parseInt(miliSeconds/10)
            let secondStr = seconds < 10 ? `0${seconds}` : seconds
            let minuteStr = minutes < 10 ? `0${minutes}` :minutes

            minsecText.innerHTML =`${minuteStr} : ${secondStr}`
            miliText.innerHTML=miliStr 
        },50)
    }
    else if(btnStart.innerHTML === 'Stop'){
        clearInterval(stopwatch)
        lapscontainer.innerHTML=''
        btnStart.classList.remove('stop')
        btnStart.innerHTML='Start'
        miliText.innerHTML='00'
        minsecText.innerHTML='00:00'
        btnLaps.setAttribute('disabled',false)
    }
})

btnLaps.addEventListener('click',()=>{
    let miliStr = miliSeconds <10 ? `0${Number.parseInt(miliSeconds/10)}` : Number.parseInt(miliSeconds/10)
    let secondStr = seconds < 10 ? `0${seconds}` : seconds
    let minuteStr = minutes < 10 ? `0${minutes}` :minutes
    let data=`${minuteStr}:${secondStr}:${miliStr}`
    laps.unshift(data)
    addLaps()
})

function addLaps(){
    lapscontainer.innerHTML=''
    laps.map((lap,index)=>{
        let lapDiv = document.createElement('div')
        lapDiv.classList.add('lap')
        let seqP = document.createElement('p')
        seqP.innerHTML=index+1

        let lapData = document.createElement('p')
        lapData.innerHTML = lap
        lapData.classList.add('timer')

        lapDiv.appendChild(seqP)
        lapDiv.appendChild(lapData)

        lapscontainer.appendChild(lapDiv)
    })
}


