 // Using const for fixed values
    const sectionTitle = "Welcome to My Web Section";
    const sectionDescription = "This section was created dynamically using var, let, and const in JavaScript.";

    // Using var for DOM element
    var section = document.createElement("div");
    section.className = "section";

    // Using let for changeable content
    let heading = document.createElement("h2");
    heading.textContent = sectionTitle;

    let paragraph = document.createElement("p");
    paragraph.textContent = sectionDescription;

    let button = document.createElement("button");
    button.textContent = "Click Me";

    // Button click event
    button.addEventListener("click", function() {
        let message = document.createElement("p");
        message.textContent = "Button Clicked!";
        section.appendChild(message);
    });

    // Append elements
    section.appendChild(heading);
    section.appendChild(paragraph);
    section.appendChild(button);

    document.body.appendChild(section);