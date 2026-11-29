const URL = "http://localhost:3000";

async function send(method, path, data) {
    const response = await fetch(URL + path, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    console.log(method, path, response.status);
    console.log(await response.text());
}

async function test() {
    await send("POST", "/posts", {
        name: "First Post",
        content: "Welcome"
    });

    await send("POST", "/posts", {
        name: "Second Post",
        content: "Hello World"
    });

    await send("GET", "/posts");

    await send("GET", "/posts/1");

    await send("PUT", "/posts/1", {
        content: "Updated Content"
    });

    await send("POST", "/posts/1/comments", {
        comment: "Great post!"
    });

    await send("GET", "/posts/1/comments");

    await send("DELETE", "/posts/2");

    await send("GET", "/posts");

    await send("GET", "/posts/100");
}

test();