
let data = false;

function dataSet(){
  return new Promise((resolve , reject)=> {
    setTimeout(()=> {
        if(data){
          resolve("Data fetch sucessfully")
        }
        else{
          reject("not yet fetched")
        }
    
  });
  });
}
         
async function fetch() {
  try{
    let data = await dataSet()
    console.log(data);
    
  } catch(error){

    console.log(error);
    

  }
    finally{
      console.log("operation completed" );
      
    }
}
fetch()


