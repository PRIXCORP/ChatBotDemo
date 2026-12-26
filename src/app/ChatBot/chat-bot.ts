import { Service } from '@angular/core';

@Service()
export class ChatBot {

    getReply(input: string): string {
        const text = input.toLowerCase();
        if (/\b(hi|hello|hey)\b/.test(text)) return 'Hello! How can I help you today?';
    if (text.includes('time')) return `It is ${new Date().toLocaleTimeString()}.`;
    if (text.includes('help')) return 'Try saying hello, asking the time, or bye.';
    if (text.includes('bye')) return 'Goodbye! Have a nice day.';

    return 'Sorry, I don’t understand that yet. Type “help”.';
    }

}
