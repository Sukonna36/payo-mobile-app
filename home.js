const validPin = 1234;
const transactionData = []


//  function to get input values 
function getInputValueNumber(id){
const inputField = document.getElementById(id)
const inputFieldValue = inputField.value
const inputFieldValueNumber = parseInt(inputFieldValue)

return inputFieldValueNumber
}


function getInputValue (id){
  const inputField = document.getElementById(id)
  const inputFieldValue = inputField.value
  return inputFieldValue
}


// function to get text value 
function getInnerText(id){
  const element = document.getElementById(id)
  const elementValue = element.innerText
  const elementValueNumber = parseInt (elementValue)
  console.log(elementValueNumber)
  return elementValueNumber
}

// function to set innerText

function setInnerText(value){
  const availableBalanceElement = document.getElementById('available-balance')
  availableBalanceElement.innerText = value
}


// function to toggle forms
function handleToggle(id){
  const forms = document.getElementsByClassName('form');
for(const form of forms){
  form.style.display = "none";
}
document.getElementById(id).style.display = "block";

}
 
// function to toggle buttons
function handleButtonToggle(id){
const formBtns = document.getElementsByClassName('form-btn')
for(const btn of formBtns){
  btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]')
  btn.classList.add('border-gray-300')
}

document.getElementById(id).classList.remove('border-gray-300')
document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')

}


// add money feature
document.getElementById('add-money-btn')
.addEventListener('click', function(e) {
  e.preventDefault();
  const bank = getInputValue('bank');
  const accountNumber = document.getElementById('account-number').value;
  const amount =getInputValueNumber('add-amount');
  const pin = getInputValueNumber('add-pin');
  const availableBalance = getInnerText('available-balance');
  
  if(accountNumber.length !==11){
    alert('please provide valid account number');
    return; 
  }

  if(pin !=validPin){
    alert('please enter your valid pin number')
    return;
  }
   if(bank === 'Select a Bank'){
    alert('please select a bank before adding money ');
   return;
  }
  const totalNewAvailableBalance = availableBalance + amount;
  
  setInnerText( totalNewAvailableBalance);
  
  const data = {
    name:"Add Money",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Data added:", transactionData);

});




// cash out feature
document.getElementById('withdraw-btn')
.addEventListener('click', function(e){
  e.preventDefault(); 
  const agentNumber = getInputValue('agent-number')
  const cashOutPin = getInputValueNumber('cash-out-pin');

  if(agentNumber.length !==11){
    alert('please provide valid agent number');
    return; 
  }
  if(cashOutPin != validPin){
    alert('please enter your valid pin number')
    return;
  }

  const amount = getInputValueNumber('withdraw-amount');
 const availableBalance = getInnerText('available-balance')

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;

  const data = {
    name:"Cash Out",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Withdraw data:", transactionData);

})
 


// transfer money feature

 document.getElementById('send-now-button')
 .addEventListener('click', function(e){
  e.preventDefault();

  const userNumber = getInputValue('user-number');
  const transferMoneyPin = getInputValueNumber('transfer-money-pin');

  if(userNumber.length !==11){
    alert('please provide valid User Number');
    return; 
  }
  if(transferMoneyPin != validPin){
    alert('please enter your valid pin number')
    return;
  }
   const amount = getInputValueNumber('transfer-amount');
  const availableBalance = getInnerText('available-balance')

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;
   const validPin = 1234;
const transactionData = []


//  function to get input values 
function getInputValueNumber(id){
const inputField = document.getElementById(id)
const inputFieldValue = inputField.value
const inputFieldValueNumber = parseInt(inputFieldValue)

return inputFieldValueNumber
}


function getInputValue (id){
  const inputField = document.getElementById(id)
  const inputFieldValue = inputField.value
  return inputFieldValue
}


// function to get text value 
function getInnerText(id){
  const element = document.getElementById(id)
  const elementValue = element.innerText
  const elementValueNumber = parseInt (elementValue)
  console.log(elementValueNumber)
  return elementValueNumber
}

// function to set innerText

function setInnerText(value){
  const availableBalanceElement = document.getElementById('available-balance')
  availableBalanceElement.innerText = value
}


// function to toggle forms
function handleToggle(id){
  const forms = document.getElementsByClassName('form');
for(const form of forms){
  form.style.display = "none";
}
document.getElementById(id).style.display = "block";

}
 
// function to toggle buttons
function handleButtonToggle(id){
const formBtns = document.getElementsByClassName('form-btn')
for(const btn of formBtns){
  btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]')
  btn.classList.add('border-gray-300')
}

document.getElementById(id).classList.remove('border-gray-300')
document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')

}


// add money feature
document.getElementById('add-money-btn')
.addEventListener('click', function(e) {
  e.preventDefault();
  const bank = getInputValue('bank');
  const accountNumber = document.getElementById('account-number').value;
  const amount =getInputValueNumber('add-amount');
  const pin = getInputValueNumber('add-pin');
  const availableBalance = getInnerText('available-balance');
  
  if(accountNumber.length !==11){
    alert('please provide valid account number');
    return; 
  }

  if(pin !=validPin){
    alert('please enter your valid pin number')
    return;
  }
   if(bank === 'Select a Bank'){
    alert('please select a bank before adding money ');
   return;
  }
  const totalNewAvailableBalance = availableBalance + amount;
  
  setInnerText( totalNewAvailableBalance);
  
  const data = {
    name:"Add Money",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Data added:", transactionData);

});




// cash out feature
document.getElementById('withdraw-btn')
.addEventListener('click', function(e){
  e.preventDefault(); 
  const agentNumber = getInputValue('agent-number')
  const cashOutPin = getInputValueNumber('cash-out-pin');

  if(agentNumber.length !==11){
    alert('please provide valid agent number');
    return; 
  }
  if(cashOutPin != validPin){
    alert('please enter your valid pin number')
    return;
  }

  const amount = getInputValueNumber('withdraw-amount');
 const availableBalance = getInnerText('available-balance')

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;

  const data = {
    name:"Cash Out",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Withdraw data:", transactionData);

})
 


// transfer money feature

 document.getElementById('send-now-button')
 .addEventListener('click', function(e){
  e.preventDefault();

  const userNumber = getInputValue('user-number');
  const transferMoneyPin = getInputValueNumber('transfer-money-pin');

  if(userNumber.length !==11){
    alert('please provide valid User Number');
    return; 
  }
  if(transferMoneyPin != validPin){
    alert('please enter your valid pin number')
    return;
  }
   const amount = getInputValueNumber('transfer-amount');
  const availableBalance = getInnerText('available-balance')

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;
  const validPin = 1234;
const transactionData = []


//  function to get input values 
function getInputValueNumber(id){
const inputField = document.getElementById(id)
const inputFieldValue = inputField.value
const inputFieldValueNumber = parseInt(inputFieldValue)

return inputFieldValueNumber
}


function getInputValue (id){
  const inputField = document.getElementById(id)
  const inputFieldValue = inputField.value
  return inputFieldValue
}


// function to get text value 
function getInnerText(id){
  const element = document.getElementById(id)
  const elementValue = element.innerText
  const elementValueNumber = parseInt (elementValue)
  console.log(elementValueNumber)
  return elementValueNumber
}

// function to set innerText

function setInnerText(value){
  const availableBalanceElement = document.getElementById('available-balance')
  availableBalanceElement.innerText = value
}


// function to toggle forms
function handleToggle(id){
  const forms = document.getElementsByClassName('form');
for(const form of forms){
  form.style.display = "none";
}
document.getElementById(id).style.display = "block";

}
 
// function to toggle buttons
function handleButtonToggle(id){
const formBtns = document.getElementsByClassName('form-btn')
for(const btn of formBtns){
  btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]')
  btn.classList.add('border-gray-300')
}

document.getElementById(id).classList.remove('border-gray-300')
document.getElementById(id).classList.add('border-[#0874f2]', 'bg-[#0874f20d]')

}


// add money feature
document.getElementById('add-money-btn')
.addEventListener('click', function(e) {
  e.preventDefault();
  const bank = getInputValue('bank');
  const accountNumber = document.getElementById('account-number').value;
  const amount =getInputValueNumber('add-amount');
  const pin = getInputValueNumber('add-pin');
  const availableBalance = getInnerText('available-balance');
  
  if(accountNumber.length !==11){
    alert('please provide valid account number');
    return; 
  }

  if(pin !=validPin){
    alert('please enter your valid pin number')
    return;
  }
   if(bank === 'Select a Bank'){
    alert('please select a bank before adding money ');
   return;
  }
  const totalNewAvailableBalance = availableBalance + amount;
  
  setInnerText( totalNewAvailableBalance);
  
  const data = {
    name:"Add Money",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Data added:", transactionData);

});




// cash out feature
document.getElementById('withdraw-btn')
.addEventListener('click', function(e){
  e.preventDefault(); 
  const agentNumber = getInputValue('agent-number')
  const cashOutPin = getInputValueNumber('cash-out-pin');

  if(agentNumber.length !==11){
    alert('please provide valid agent number');
    return; 
  }
  if(cashOutPin != validPin){
    alert('please enter your valid pin number')
    return;
  }

  const amount = getInputValueNumber('withdraw-amount');
 const availableBalance = getInnerText('available-balance')

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;

  const data = {
    name:"Cash Out",
    date: new Date().toLocaleTimeString()
    }
    transactionData.push(data)
    console.log("Withdraw data:", transactionData);

})
 


// transfer money feature

 document.getElementById('send-now-button')
.addEventListener('click', function(e){
  e.preventDefault();

  const userNumber = getInputValue('user-number');
  const transferMoneyPin = getInputValueNumber('transfer-money-pin');

  if(userNumber.length !==11){
    alert('please provide valid User Number');
    return; 
  }
  if(transferMoneyPin != validPin){
    alert('please enter your valid pin number')
    return;
  }

  const amount = getInputValueNumber('transfer-amount');
  const availableBalance = getInnerText('available-balance');

  const totalNewAvailableBalance = availableBalance - amount;
  document.getElementById('available-balance').innerText = totalNewAvailableBalance;


  const data = {
    name: "Transfer Money",
    date: new Date().toLocaleTimeString()
  }
  transactionData.push(data);
  console.log("Transfer data:", transactionData);
});

 
// transaction button feature

document.getElementById('transaction-button')
.addEventListener('click', function(e){
  handleToggle('transaction-parent');
  handleButtonToggle('transaction-button');
 const transactionContainer = document.getElementById('transaction-container')

 for (const data of transactionData ){
  const div = document.createElement('div')
  div.innerHTML=`
   <div class=" bg-white rounded-xl p-3 flex justify-between items-center">
    <div class="flex items-center">
    <div class="p-3 rounded-full bg-[#f4f5f7]">
      <img src="assets/wallet1.png" class="mx-auto">
    </div>
    <div class="ml-3">
     <h1>${data.name}</h1> 
     <p>${data.date}</p>
    </div>
  </div>
  <i class="fa-solid fa-ellipsis-vertical"></i>
    </div>
  `;

  transactionContainer.appendChild(div)
 }
})



// toggling feature 


// add money toggling feature 
document.getElementById('add-button')
.addEventListener('click', function(e){
 
handleToggle('add-money-parent');
handleButtonToggle('add-button');

})

// cashout toggling feature 
document.getElementById('cash-out-button')
.addEventListener('click', function(e){
  
handleToggle('cash-out-parent');
handleButtonToggle('cash-out-button');

})


// transfer money toggling feature 
document.getElementById('transfer-button')
.addEventListener('click', function(e){
  
handleToggle('transfer-money-parent');
handleButtonToggle('transfer-button');
}) 

// get bonus toggling feature 
document.getElementById('get-bonus-button')
.addEventListener('click', function(e){

handleToggle('get-bonus-parent');
handleButtonToggle('get-bonus-button');
})


// pay bill toggling feature
document.getElementById('pay-bill-button')
.addEventListener('click', function(e){

handleToggle('pay-bill-parent');
handleButtonToggle('pay-bill-button');
})


// transaction toggling feature
// document.getElementById('transaction-button')
// .addEventListener('click', function(e){
// handleToggle('transaction-parent');
// handleButtonToggle('transaction-button');
// )}
})
 


document.getElementById('transaction-button')
.addEventListener('click', function(e){
  handleToggle('transaction-parent');
  handleButtonToggle('transaction-button');
 const transactionContainer = document.getElementById('transaction-container')

 for (const data of transactionData ){
  const div = document.createElement('div')
  div.innerHTML=`
   <div class=" bg-white rounded-xl p-3 flex justify-between items-center">
    <div class="flex items-center">
    <div class="p-3 rounded-full bg-[#f4f5f7]">
      <img src="assets/wallet1.png" class="mx-auto">
    </div>
    <div class="ml-3">
     <h1>${data.name}</h1> 
     <p>${data.date}</p>
    </div>
  </div>
  <i class="fa-solid fa-ellipsis-vertical"></i>
    </div>
  `;

  transactionContainer.appendChild(div)
 }
})



// toggling feature 


// add money toggling feature 
document.getElementById('add-button')
.addEventListener('click', function(e){
 
handleToggle('add-money-parent');
handleButtonToggle('add-button');

})

// cashout toggling feature 
document.getElementById('cash-out-button')
.addEventListener('click', function(e){
  
handleToggle('cash-out-parent');
handleButtonToggle('cash-out-button');

})


// transfer money toggling feature 
document.getElementById('transfer-button')
.addEventListener('click', function(e){
  
handleToggle('transfer-money-parent');
handleButtonToggle('transfer-button');
}) 

// get bonus toggling feature 
document.getElementById('get-bonus-button')
.addEventListener('click', function(e){

handleToggle('get-bonus-parent');
handleButtonToggle('get-bonus-button');
})


// pay bill toggling feature
document.getElementById('pay-bill-button')
.addEventListener('click', function(e){

handleToggle('pay-bill-parent');
handleButtonToggle('pay-bill-button');
})


// transaction toggling feature
// document.getElementById('transaction-button')
// .addEventListener('click', function(e){
// handleToggle('transaction-parent');
// handleButtonToggle('transaction-button');
// )}
})
 


document.getElementById('transaction-button')
.addEventListener('click', function(e){
  handleToggle('transaction-parent');
  handleButtonToggle('transaction-button');
 const transactionContainer = document.getElementById('transaction-container')

 for (const data of transactionData ){
  const div = document.createElement('div')
  div.innerHTML=`
   <div class=" bg-white rounded-xl p-3 flex justify-between items-center">
    <div class="flex items-center">
    <div class="p-3 rounded-full bg-[#f4f5f7]">
      <img src="assets/wallet1.png" class="mx-auto">
    </div>
    <div class="ml-3">
     <h1>${data.name}</h1> 
     <p>${data.date}</p>
    </div>
  </div>
  <i class="fa-solid fa-ellipsis-vertical"></i>
    </div>
  `;

  transactionContainer.appendChild(div)
 }
})



// toggling feature 


// add money toggling feature 
document.getElementById('add-button')
.addEventListener('click', function(e){
 
handleToggle('add-money-parent');
handleButtonToggle('add-button');

})

// cashout toggling feature 
document.getElementById('cash-out-button')
.addEventListener('click', function(e){
  
handleToggle('cash-out-parent');
handleButtonToggle('cash-out-button');

})


// transfer money toggling feature 
document.getElementById('transfer-button')
.addEventListener('click', function(e){
  
handleToggle('transfer-money-parent');
handleButtonToggle('transfer-button');
}) 

// get bonus toggling feature 
document.getElementById('get-bonus-button')
.addEventListener('click', function(e){

handleToggle('get-bonus-parent');
handleButtonToggle('get-bonus-button');
})


// pay bill toggling feature
document.getElementById('pay-bill-button')
.addEventListener('click', function(e){

handleToggle('pay-bill-parent');
handleButtonToggle('pay-bill-button');
})


// transaction toggling feature
// document.getElementById('transaction-button')
// .addEventListener('click', function(e){
// handleToggle('transaction-parent');
// handleButtonToggle('transaction-button');
// )}