const express = require('express')
const app = express()
const port = 8000

app.use(express.urlencoded({extended : true}))
app.use(express.json())
app.use(express.static('public'))

app.post('/api/form-post',(requset,response) => {
    let name = requset.body.name || ''
    let email = requset.body.email || ''
    let message = requset.body.message || ''
    let  send = `
        <table border="1">
        <caption>ข้อมูลที่ส่งขึ้นไป</caption>
        <tr><td>ชื่อ:</td><td>${name}</td></tr>
        <tr><td>อีเมล:</td><td>${email}</td></tr>
        <tr><td>ข้อความ:</td><td>${message}</td></tr>
        </table>
`
response.send(send)
})

app.listen(port, () => {
    console.log('Server listening on port' + port)
})
