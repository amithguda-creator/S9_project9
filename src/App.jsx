import styled from 'styled-components'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const Page = styled.div`
    min-height: 30vh;
    background-color: #13f767ff;
    padding: 20px;
    font-family: Arial, sans-serif;
  `;

  const Page1 = styled.div`
    min-height: 30vh;
    background-color: #6b5752ff;
    padding: 20px;
    font-family: Arial, sans-serif;
  `;

  const MyButton = styled.button`
    padding: 15px 30px;
    background-color: #d52597ff;
    border: none;
    color: white;
    font-size: 18px;
    cursor: pointer;
    border-radius: 8px;

    &:hover {
      background-color: #7829beff;
    }
  `;

  return (
    <>
      <Page>
        <h1>Styled Component Page</h1>
        <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    
      </Page>

      <Page1>
        <h1>Styled Component Page1</h1>
        <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      </Page1>

      <MyButton>
        Styled Button
      </MyButton>
    </>
  )
}

export default App