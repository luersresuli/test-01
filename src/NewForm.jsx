import React, {useState} from 'react'
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';


const NewForm = () => {
    const [emri, setEmri] = useState ("")
    const [email, setEmail] = useState ("")
    const [comment, setComment] = useState("")
    const [sms, setSms] = useState()
    const handleSubmit = (e) =>{
        e.preventDefault()
        setSms("Emri juaj eshte "+emri+" dhe emaili juaj eshte: "+email)
    }
  return (
    <div>
        <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="emri">
        <Form.Label>Emri</Form.Label>
        <Form.Control type="text" value={emri} onChange={(e)=>setEmri(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="email">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
      </Form.Group>
      <Form.Group className="mb-3" controlId="comment">
        <Form.Label>Example textarea</Form.Label>
        <Form.Control as="textarea" rows={3}  value={comment} onChange={(e)=>setComment(e.target.value)}/>
      </Form.Group>
    <Button type='submit'>Submit</Button>
    </Form>
<p>{sms}</p>
    </div>
  )
}

export default NewForm
