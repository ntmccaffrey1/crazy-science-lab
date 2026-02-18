/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. 
// Utilize shorthand property names to simplify your code.

const name = "Nolan McCaffrey";
const age = 35;
const studyField = "Web Development";

const participant = {
    name,
    age,
    studyField
};

/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the 
// participant's details using `this` and a template string.

const participantCopy = {
    ...participant,
    displayInfo() {
        console.log(`My name is ${this.name}, I am ${this.age} years old and in the field of ${this.studyField}.`);
    }
};

participantCopy.displayInfo();

/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.

const participantCopy2 = {
    ...participant,
    displayInfo: () => {
        console.log(`My name is ${this.name}, I am ${this.age} years old and in the field of ${this.studyField}.`);
    }
};

participantCopy2.displayInfo();

/*
 * Observations:
 * Arrow functions do not have their own this. They inherit this from their surrounding scope. 
 * When they are used as an object method, this does not refer to the object and results in undefined.
 */

/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments 
// alongside an object and returns a new object with that property dynamically set.

function updateParticipantInfo(participant, prop, val) {
    return {
        ...participant,
        [prop]: val
    };
}

console.log(updateParticipantInfo(participant, 'name', 'Bob'));