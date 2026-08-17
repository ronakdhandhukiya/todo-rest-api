const express = require("express")
const fs = require("fs/promises")


const app = express()
const PORT = 3200

app.use(express.json())

const FILE = "task.json"

app.get("/tasks", async(req, res) => {
  const data = await fs.readFile(FILE, "utf-8")
  const tasks = JSON.parse(data)

  res.json(tasks)
})
// Add
app.post("/tasks/add_task", async (req, res) => {
  const data = await fs.readFile(FILE, "utf-8")
  const tasks = JSON.parse(data)

  const newTask = {
    id: Date.now(),
    task: req.body.task,
    completed: false
  }

  tasks.push(newTask)

 await fs.writeFile(FILE, JSON.stringify(tasks, null, 2))

  res.status(201).json({"message":"Task Added successfully",task:newTask})

})

app.get("/tasks/:id", async(req, res) => {
  const data = await fs.readFile(FILE, "utf-8")
  const tasks = JSON.parse(data)

  const id = Number(req.params.id)

  const task = tasks.find((task) => task.id === id)

  if (!task) {
    return res.json({ "message": "task not found" })
  }
  res.json(task)
})


// update

app.put("/tasks/update/:id", async(req, res) => {
  const data = await fs.readFile(FILE, "utf-8")
  const tasks = JSON.parse(data)

  const id = Number(req.params.id)

  const taskIndex = tasks.findIndex((task) => task.id === id)

  if (taskIndex === -1) {
    return res.json({ "message": "Task Not Found" })
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    task: req.body.task,
    completed: req.body.completed
  }

 await fs.writeFile(FILE, JSON.stringify(tasks, null, 2))

  res.json({"message":"Task Updated successfully",task:tasks[taskIndex]})
})

// Delete

app.delete("/tasks/delete/:id", async(req, res) => {
  const data = await fs.readFile(FILE, "utf-8")
  const tasks = JSON.parse(data)

  const id = Number(req.params.id)

  const taskIndex = tasks.findIndex((task)=> task.id===id)

  if(taskIndex === -1){
    return res.json({"message":"Task Not Found"})
  }

  const deletedTask = tasks.splice(taskIndex,1)

 await fs.writeFile(FILE,JSON.stringify(tasks,null,2))

  res.json({"message":"Task Deleted successfully",
    task :deletedTask[0]
  })
})



app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
})