const cl = console.log;

function snackbar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    });
}

function hrCall() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let data = "Candidate is Shortlisted for 1st Round";
                resolve(data);
            } else {
                let err = "Looking for candidate ....";
                reject(err);
            }
        }, 1000);
    })
}

function FirstRound() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let data = "Candidate is Shortlisted for 2nd Round";
                resolve(data);
            } else {
                let err = "Candidate is Poor in Basics";
                reject(err);
            }
        }, 900);
    })
}

function SecondRound() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if (success) {
                let data = "Candidate is Shotlisted for Last Round";
                resolve(data);
            } else {
                let err = "candidate is not able to explain prevoius projects";
                reject(err);
            }
        }, 800);
    })
}

function LastRound(){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            let success = Math.random() >= 0.5;
            if(success){
                let data = "Got Offer Letter";
                resolve(data);
            }else{
                let err = "Candidate is not fit for profile";
                reject(err);
            }
        }, 700);
    })
}

hrCall()
    .then(res => {
        cl(res)
        return FirstRound();
    }).then(res => {
        cl(res)
        return SecondRound();
    }).then(res => {
        cl(res)
        return LastRound();
    }).then( res =>{
        snackbar(res,"success");
    }).catch(err => {
        snackbar(err,"error");
    })