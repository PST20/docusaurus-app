import React from 'react';
import Layout from '@theme/Layout';
import './hello.module.css';

export default function Hello() {
  return (
    /** Each page doesn't come with any styling. You will need to import the Layout component from @theme/Layout and
       wrap your contents within that component if you want the navbar and/or footer to appear. */
    <Layout title="Hello" description="Hello React Page">
    <>
        <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '15vh', gap: '20px'}}>
            <img src="/img/logo.svg" alt="Docusaurus" />
      
            <p style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '8vh',
                fontSize: '30px',
            }}>Hello React Page !!</p>

            <img src="/img/react-logo.svg" alt="react" />
        </div>

      <div
        className='my-container'
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '35vh',
          fontSize: '20px',
        }}>
        <button type="button" className="button button--secondary button--lg" style={{display: 'flex'}}>
            <a href="https://docusaurus.io/docs/styling-layout">Customizing a React Page with Docusaurus</a>
        </button>
      </div>
      <br />
      
      <h2> We can customize styling through stylesheets.</h2>
      <h2> Swizzling, allows deeper site customizations...</h2>

      <br/>

      <div className="form-container">
        <form> 
          <h1>Sample form:</h1>
            <label for="textfield">Text Field:</label>
            <input type="text" id="textfield" name="textfield" required/>
            
            <label for="textarea">Text Area:</label>
            <textarea id="textarea" name="textarea" rows="4" required></textarea>
            
            <button type="submit">Submit</button>
        </form>
      </div>
      </>

    </Layout>
  );
}