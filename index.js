import { Command } from "commander";
import { listContacts, getContactById, removeContact, addContact } from "./src/contacts.js";

const program = new Command();

const invokeAction = async ({ action, id, name, email, phone }) => {
  switch(action) {
    case "list":
      const allContacts = await listContacts();
      console.table(allContacts);
      break;
    case "get":
      console.log(await getContactById(id));
      break;
    case "add":
      console.log(await addContact(name, email, phone));
      break;
    case "remove":
      console.log(await removeContact(id));
      break;
    default:
      console.warn("Unknown action");
  }
};

program
  .option("-a, --action <type>", "choose action")
  .option("-i, --id <type>", "contact id")
  .option("-n, --name <type>", "contact name")
  .option("-e, --email <type>", "contact email")
  .option("-p, --phone <type>", "contact phone");

program.parse(process.argv);
const options = program.opts();

invokeAction(options);
