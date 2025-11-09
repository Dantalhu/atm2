
class User {
    constructor(public name: string, private walletBalance: number){}
    depositToATM(atm: ATM, amount:number):void {
        if (this.walletBalance < amount){
            throw new Error("Недостаточно средств на балансе")
        }
        this.walletBalance -= amount
        atm.deposit(amount)

        console.log(`${this.name} положил ${amount}₽ в банкомат.`);
        console.log(`Баланс банкомата: ${atm.getCash()}₽`);
        console.log(`Баланс ${this.name}: ${this.walletBalance}₽`);
        console.log()
    }

    withdrawFromATM(atm:ATM, amount: number): void {
        atm.withdraw(amount)
        this.walletBalance += amount
       
        console.log(`${this.name} снял ${amount}₽.`);
        console.log(`Баланс банкомата: ${atm.getCash()}₽`);
        console.log(`Баланс ${this.name}: ${this.walletBalance}₽`);
        console.log();
    }
    getBalance(): number {
        return this.walletBalance
    }
}

class ATM {
    constructor(private cash: number) {}

    deposit(amount: number): number{
        this.cash += amount
        return this.cash
    }
    withdraw(amount:number): number{
        console.log("снятие средств")
        if(this.cash >= amount){
            this.cash -= amount
            return this.cash
        }
        throw "недостаточно средств"
    }
    getCash(): number {
        return this.cash
    }
}


function main() {
    const atm = new ATM(10000)

    const ivan = new User("Иван", 5000)
    const maria = new User("Мария", 5000)
    const petr = new User("Петр", 3000)

    console.log("Начало:");
    console.log(`Баланс банкомата: ${atm.getCash()}₽`);
    console.log(`Баланс Ивана: ${ivan.getBalance()}₽`);
    console.log(`Баланс Марии: ${maria.getBalance()}₽`);
    console.log(`Баланс Петра: ${petr.getBalance()}₽`);
    console.log();

    console.log("Операции:")
    
    try {
        ivan.depositToATM(atm,2000)
        maria.withdrawFromATM(atm, 1500)
        petr.depositToATM(atm,3000)
        ivan.withdrawFromATM(atm, 500)

    } 
    catch (error) {
        console.log("Ошибка")
    }

    console.log("=== Итоговое состояние ===");
    console.log(`Баланс банкомата: ${atm.getCash()}₽`);
    console.log(`Баланс Ивана: ${ivan.getBalance()}₽`);
    console.log(`Баланс Марии: ${maria.getBalance()}₽`);
    console.log(`Баланс Петра: ${petr.getBalance()}₽`);
}
main()
console.log("end")