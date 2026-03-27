// const heading = React.createElement("h1", 
//     {id: "heading"}, 
//     "Hi this is Hello World using React"
//     );

// console.log(heading); //object

// const root = ReactDOM.createRoot(document.getElementById("root"));
            
// root.render(heading);

// creating nested element

const parent = React.createElement(
    "div" ,
    {id : "parent"},[
    React.createElement("div", {id : "child"}, [
        React.createElement("h1", {id: "heading"},  "Im an h1 tag"),
        React.createElement("h2", {},  "Im an h2 tag"),
    ]), 
    React.createElement("div", {id : "child2"}, [
        React.createElement("h1", {id: "heading"},  "Im an h1 tag"),
        React.createElement("h2", {},  "Im an h2 tag"),
    ]),
]
);
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
            
root.render(parent);





