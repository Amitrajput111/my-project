import{useState} from"react";

export default function Form () {
   let [formData,setFormData]= useState({
     fullName:"",
     username:"",
   });

    let handleInputChange = (event)=> {
        let fieldName = event.target.name;
        let newValue = event.target.value;
        setFormData((currData) => {
            currData[fieldName] = newValue;
            return {...currData};
        }

        )
    }

    return (
        <form onsubmit = {handelSubmit = (event)-=}>
            <label htmlFor="fullName">Full Name</label>
            <input 
            placeholder="enter full name"
            type="text" 
            value={formData.fullName}
        
            id = "fullName"
            name ="fullName"
            />
            <br></br>
            <br> </br>
              <label htmlFor="username">username</label>
            <input 
            placeholder="enter username"
            type="text" 
            value={formData.username}
             id ="username"
             name=""
            
            /><button> Submit</button>
        
        </form>
    )
}