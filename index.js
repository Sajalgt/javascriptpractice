const fs = require("fs").promises;
const {promisify} = require("util");
const chips = promisify(require("fs").readFile);

fs.writeFile("welcome.txt", "just started learning promises", "utf-8",
    (error)=>{
        if(error){
            console.log("Error in creating file");
        }
        else{
            console.log("File is created");
        }
    })

    async function readFileData(){
        try{
            let data = await fs.readFile("welcome.txt", "utf-8")
            console.log("File Data:", data);

        }catch{
            console.error("Error is loading...", error);
        }
    }

    readFileData();

    async function readWithPromisify(){
        try{
            let fileData = await chips("welcome.txt","utf-8")
            console.log("File Data:", fileData);
        }catch(err){
            console.log(err);
        }
    }

    readWithPromisify();