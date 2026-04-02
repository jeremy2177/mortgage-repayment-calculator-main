document.getElementById("calculate-btn").onclick = function calculateRepayments() {

const mortgageAmount = parseFloat(document.getElementById('mortgage-amount').value);
const mortgageTerm = parseFloat(document.getElementById('mortgage-term').value);
const interestRate = parseFloat(document.getElementById('interest-rate').value);
const repaymentType = document.querySelector('input[name="mortgage-type"]:checked');

console.log(repaymentType)

const repaymentResult= ((mortgageAmount)+((mortgageAmount )*(interestRate / 100) * mortgageTerm))


const interestOnlyResult =((mortgageAmount)*(interestRate / 100)* mortgageTerm)


if (repaymentType === document.getElementById("repayment")) {
    console.log(repaymentResult)
    document.getElementById("results-container").innerHTML = repaymentResult;
} else {
    document.getElementById("results-container").innerHTML = interestOnlyResult;
    console.log(interestOnlyResult)
}

// console.log(mortgageAmount)
// console.log(mortgageTerm)
// console.log(interestRate)
// console.log(repaymentType)
}


