// src/index.ts
import { store } from './store';
import { fetchUsers } from './store/reducers/userSlice';
import * as readline from 'readline';
import { AppDispatch } from './store';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const unsubscribe = store.subscribe(() => {
  console.log('State updated:', store.getState());
});

const main = () => {
  rl.question('Type "fetch" to get users, or "exit" to quit: ', (input) => {
    if (input === 'fetch') {
      (store.dispatch as AppDispatch)(fetchUsers());
      main();
    } else if (input === 'exit') {
      unsubscribe();
      rl.close();
    } else {
      console.log('Invalid command.');
      main();
    }
  });
};

main();
