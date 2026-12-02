// test
import { BigNumber } from '../api/BigNumber';
import { ExponentialCost, FreeCost } from '../api/Costs';
import { theory } from '../api/Theory';
import { Utils } from '../api/Utils';

var id = 'my_theory';
var name = 'My Theory';
var description = 'i guess bro';
var authors = 'g';

let currency;
let clicker;
let c1;

let init = () =>
{
    currency = theory.createCurrency(Skill);

    {
        clicker1 = theory.createUpgrade(1, currency, new FreeCost);
        clicker1.description = Utils.getMath('\\rho \\leftarrow \\rho * 2');
        clicker1.info = 'Multiplies currency by 2';
        clicker1.bought = (amount) => currency.value *= 2;
    }
    
    {
        clicker2 = theory.createUpgrade(2, currency, new FreeCost);
        clicker2.description = Utils.getMath('\\rho \\leftarrow \\rho / 2');
        clicker2.info = 'Divides currency by 2';
        clicker2.bought = (amount) => currency.value /= 2;
    }
    
    {
        clicker3 = theory.createUpgrade(3, currency, new FreeCost);
        clicker3.description = Utils.getMath('\\rho \\leftarrow \\rho + 1');
        clicker3.info = 'Increases currency by 1';
        clicker3.bought = (amount) => currency.value += 1;
    }

    {
        clicker4 = theory.createUpgrade(4, currency, new FreeCost);
        clicker4.description = Utils.getMath('\\rho \\leftarrow \\rho - 1');
        clicker4.info = 'Decreases currency by 1';
        clicker4.bought = (amount) => currency.value -= 1;
    }

    {
        clicker5 = theory.createUpgrade(5, currency, new FreeCost);
        clicker5.description = Utils.getMath('\\rho \\leftarrow 0');
        clicker5.info = 'Sets currency to 0';
        clicker5.bought = (amount) => currency.value = 0;
    }

    {
        c1 = theory.createUpgrade(6, currency, new ExponentialCost(10, 1));
        let getDesc = (level) => `c_1 = ${getc1(level).toString(0)}`;
        c1.getDescription = (amount) => Utils.getMath(getDesc(c1.level));
        c1.getInfo = (amount) => Utils.getMathTo(getDesc(c1.level),
        getDesc(c1.level + amount));
    }
}

let getc1 = (level) => Utils.getStepwisePowerSum(level, 2, 5, 0);

var tick = (elapsedTime, multiplier) =>
{
    let dt = BigNumber.from(elapsedTime * multiplier);
    currency.value += dt * getc1(c1.level);
}

var getPrimaryEquation = () => `\\dot{\\rho} = c_1`;

var get2DGraphValue = () => currency.value.sign *
(BigNumber.ONE + currency.value.abs()).log10().toNumber();

init();