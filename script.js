
    let numb = [2, 1, 6, 4, 8,3, 10, 9,7, 5];

    function number() {
        for (let i = 0; i < numb.length; i++) {
            for (let j = 0; j < numb.length +1; j++) {
                if ( numb[j] > numb[j + 1]) {
                    
                    let num = numb[j];
                    numb[j] = numb[j + 1];
                    numb[j + 1] = num;
                }
            }
        }

        
        document.getElementById("numbers").innerHTML = numb
    }



