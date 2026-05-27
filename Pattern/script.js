function searchPattern(){

    let txt =
        document.getElementById("text").value;

    let pat =
        document.getElementById("pattern").value;

    let start =
        performance.now();

    let index = -1;

    for(let i = 0; i <= txt.length - pat.length; i++){

        if(txt.substring(i, i + pat.length) === pat){

            index = i;

            break;
        }
    }

    let end =
        performance.now();

    let time =
        (end - start).toFixed(6);

    document
        .getElementById("resultBox")
        .style.display = "block";

    if(index !== -1){

        document
            .getElementById("status")
            .innerHTML =
            "✅ Pattern Found";

        document
            .getElementById("status")
            .style.color = "green";

    }else{

        document
            .getElementById("status")
            .innerHTML =
            "❌ Pattern Not Found";

        document
            .getElementById("status")
            .style.color = "red";
    }

    document
        .getElementById("index")
        .innerHTML = index;

    document
        .getElementById("time")
        .innerHTML = time + " ms";
}