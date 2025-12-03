// event bubbling example in JavaScript
// Create a nested structure of div elements
const outerDiv = document.createElement('div');
outerDiv.style.width = '300px';
outerDiv.style.height = '300px';
outerDiv.style.backgroundColor = 'lightblue';
outerDiv.style.padding = '20px';    
outerDiv.textContent = 'Outer Div';
document.body.appendChild(outerDiv);
const innerDiv = document.createElement('div');
innerDiv.style.width = '200px';
innerDiv.style.height = '200px';
innerDiv.style.backgroundColor = 'lightgreen';
innerDiv.style.padding = '20px';

innerDiv.textContent = 'Inner Div';

outerDiv.appendChild(innerDiv);


// Add event listener to outer div
outerDiv.addEventListener('click', function() {
    alert('Outer Div Clicked!');
});
// Add event listener to inner div
innerDiv.addEventListener('click', function() {
    alert('Inner Div Clicked!');
});
// When you click on the inner div, both alerts will show up due to event bubbling.
// Clicking on the outer div will only show the outer div alert.
// To stop the bubbling, you can use event.stopPropagation() in the inner div's event listener

innerDiv.addEventListener('click', function(event) {
    event.stopPropagation(); // Stop the event from bubbling up
    event.stopImmediatePropagation(); // Prevent other listeners of the same event on the same element from being called
    alert('Inner Div Clicked without bubbling!');
});

// Now, clicking on the inner div will only show the inner div alert.

// to demonstrate event capturing, we can add another listener to the outer div
outerDiv.addEventListener('click', function() {
    alert('Outer Div Clicked during capturing!');
}, { capture: true });

// Now, when you click on the inner div, you will first see the outer div capturing alert,
// followed by the inner div alert, and the outer div bubbling alert will not show up due to stopPropagation.   

// catch capture phase event and bubble phase event
for (let element of [outerDiv, innerDiv]) {
    element.addEventListener('click', function() {
        console.log(`${this.textContent} - Capturing Phase`);
    }, { capture: true });

    element.addEventListener('click', function() {
        console.log(`${this.textContent} - Bubbling Phase`);
    }, { capture: false });
}