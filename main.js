const form = document.querySelector('#form');


const nameIconError = document.querySelector('#name-icon-error');
const nameMsgError = document.querySelector('#name-msg-error');
 
 const LastNameIconError = document.querySelector('#Last-name-icon-error');
 const LastNameMsgError = document.querySelector('#Last-name-msg-error');

 const emailIconError = document.querySelector('#email-icon-error');
 const emailMsgError = document.querySelector('#email-msg-error');

 const passwordIconError = document.querySelector('#password-icon-error');
 const passwordMsgError = document.querySelector('#password-msg-error');


form.addEventListener('submit',(e)=>{
    e.preventDefault();   //este codigo e.preventDefault(); evita que la paggina se reinicie cuando se  envia el formulario.
    
    const nameInput = e.target[0]; 
    const nameValue = nameInput.value;

    const lasNameInput = e.target[1]; 
    const lasNameValue = lasNameInput.value;
    
    const emailInput = e.target[2]; 
    const emailValue = emailInput.value;

     const passwordInput = e.target[3]; 
    const passwordValue = passwordInput.value;
//NAME
   valiDateInput(nameValue.trim() ==='',nameMsgError,nameIconError,nameInput);
   //LAS NAME
   valiDateInput(lasNameValue.trim() ==='',LastNameIconError,LastNameMsgError,lasNameInput);
   //PASSWORD
   const regExpPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/gm;
   const passwordValid = regExpPassword.test(passwordValue);
   valiDateInput(!passwordValid,passwordIconError,passwordMsgError,passwordInput);
   //EMAIL la constante que le sigue es una exprecion regular para validar el email.
   const regExpEmail = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;
   const emailValid = regExpEmail.test(emailValue); //esta constante es para provar si se cumple la exprecion regular anterior.
    valiDateInput(!emailValid,emailIconError,emailMsgError,emailInput);

});

function valiDateInput(condition,IconError,msgError,Input){

    if (condition){
       msgError.classList.remove('hidden');//aqui se quita la clase hidden
      IconError.classList.remove('hidden'); 
      Input.classList.add('border-red-400');
   }else{
    IconError.classList.add('hidden');  //y aqui se agrega la clase hidden
    msgError.classList.add('hidden');
    Input.classList.remove('border-red-400');
   } 
   

}