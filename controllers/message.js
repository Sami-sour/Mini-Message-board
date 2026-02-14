const messages = [
    {
        text: "Hieee there!",
        user: "Amndo",
        added: new Date()
    },
    {
        text: "Hello World",
        user: "Charles",
        added: new Date()
    },
    {
        text: "Nice to meet you",
        user: "Samiksha",
        added: new Date()
    }
]

async function handleHomePageMessage(req, res) {
   res.render("index", {
    title: "Mini Message Board",
    messages: messages
   })
}

async function handleNewMessage(req, res) {
    res.render("form")
}

async function handleFormSubmission(req, res) {
    const {user, text} = req.body;
  
    messages.push({
        user, 
        text,
        added: new Date()
    })
    res.redirect("/")
}

module.exports = {
    handleHomePageMessage,
    handleNewMessage,
    handleFormSubmission
}