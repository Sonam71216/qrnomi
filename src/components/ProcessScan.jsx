import React from 'react'
import Step1 from "../assets/images/scan-step01.svg"
import Step2 from "../assets/images/scan-step02.svg"
import Step3 from "../assets/images/scan-step03.svg"

function Process() {
  return (
    <section className='process-sec'>
        <div className="container">
            <div class="section-heading mb-4"><span class="eyebrow">Simple 3-Step Workflow</span><h2>Create a QR Code in 3 Steps</h2><p>From link to print-ready vector code in seconds—no design skills or complex setup required.</p></div>
            <div className="row">
                <div className="col-md-4">
                    <div className="pro-box">
                        <div className="step-img">
                        <img src={Step1} alt="" />
                        </div>
                        <p>Step 1 </p>
                        <h4>Open Scanner or Upload</h4>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="pro-box scanbox03">
                        <div className="step-img">
                        <img src={Step2} alt="" /></div>
                        <p>Step 2 </p>
                        <h4>Point & Detect QR</h4>
                       
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="pro-box scanbox03">
                        <div className="step-img">
                        <img src={Step3} alt="" />
                        </div>
                        <p>Step 3 </p>
                        <h4>View & Take Action</h4>
                    </div>
                </div>
            </div>
        </div>
      
    </section>
  )
}

export default Process
