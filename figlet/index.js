import figlet from "figlet";
import { generate } from "random-words";

figlet("Hello Pritam!!", function (err, data) {
    if (err) {
        console.log("Something went wrong...");
        console.dir(err);
        return;
    }
    console.log(data);
});

async function write() {
    const text = await figlet.text("Code");
    console.log(text)
};

write()


console.log(generate())