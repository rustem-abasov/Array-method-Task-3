// forEach Metodu

const numbers = [2, 4, 6];
const meyveler = ["alma", "armud", "banan"];

numbers.forEach(num => {
  console.log(num * 10);
});

meyveler.forEach(meyve => {
  console.log("Men " + meyve  + " sevirem");
});

numbers.forEach(function(num) {
    if(num%2===0){
        console.log(num + " cut ededdir");
    }
    else{(console.log(num + " tek ededdir"));
    }
    });

    // map Metodu

    const kvadrat = numbers.map(num => num * num);
    console.log(kvadrat);

    const meyvelerBoyuk = meyveler.map(meyve => meyve.toUpperCase());
    console.log(meyvelerBoyuk);

    const numUnder = numbers.map(num => num + 5);
    console.log(numUnder);