document.getElementById('checkBudgetBtn').addEventListener('click', function() {
  let budgetInput = prompt(' What is your total budget in $? ');
  let budget = parseFloat(budgetInput);
  if (isNaN(budget)) {
    alert(' Budget must be a number. Please try again.');
    return;
  }
  let priceInput = prompt(' What is the price of the item in $?');
  let price = parseFloat(priceInput);
  if (isNaN(price)) {
    alert(' Price must be a number. Please try again.');
    return;
  }
  let savingsInput = prompt(' Do you have any extra savings? (optional , please give your answer only by amount or leave empty if u dont have any.)');
  let savings = parseFloat(savingsInput);
  if (isNaN(savings)) {
    savings = 0;   
  }
  if (isNaN(savings)) {
    alert(' Saving must be a number. Please try again.');
    return;
  }
  let totalAvailable = budget + savings;
  let message;
  if (totalAvailable >= price) {
    message = ` You CAN afford it! 
     Budget: $${budget} 
     Savings: $${savings} 
     Price: $${price} 
    Total available: $${totalAvailable} `;
  } else {
    let shortfall = price - totalAvailable;
    message = ` Sorry, you cannot afford it. 
     Budget: $${budget} 
     Savings: $${savings} 
     Price: $${price} 
    You need $${shortfall}  more.`;
  }
  alert(message);
  document.getElementById('resultMessage').innerText = message.split('\n')[0];
});