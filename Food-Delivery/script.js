
// const root = document.querySelector('#root');
// root.innerHTML = "shivkar js";

// const div = document.createElement('div');
// div.innerHTML = "grind";
// document.body.appendChild(div);

const div = React.createElement( "div", { id: "heading-cont", className: "container" },
    React.createElement( "h1", { id: "heading" }, "this is heading" )
);

const root = ReactDOM.createRoot(document.querySelector('#root'));

root.render( div );