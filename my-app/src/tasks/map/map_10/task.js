/*У тебя массив строк с email-адресами:Нужно вернуть массив объектов, где:

username — часть перед @

domain — часть после @*/

    const emails = ["alice@gmail.com", "bob@yahoo.com", "kate@outlook.com"];
    const result = emails.map(email => {
        const[username,domain] = email.split('@');
            return{
                username: username,
                domain: domain,
            }

    });
    console.log(result);
