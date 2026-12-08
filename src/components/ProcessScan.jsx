import React from 'react'
import Step1 from "../assets/images/scan-step01.svg"
import Step2 from "../assets/images/scan-step02.svg"
import Step3 from "../assets/images/scan-step03.svg"

function Process() {
  return (
    <section className='process-sec'>
        <div className="container">
            <div class="section-heading mb-4"><span class="eyebrow">Simple 3-Step Workflow</span><h2>How to Scan QR Code</h2><p>Scan any QR code instantly with your camera or by uploading an image.</p></div>
            <div className="row">
                <div className="col-md-4">
                    <div className="pro-box">
                        <div className="step-img">
                        <img src={Step1} alt="" />
                        </div>
                        <p>Step 1 </p>
                        <h4>Open Scanner or Upload</h4>
                        <p>Allow camera access to open the live scanner instantly, or upload a QR code image/screenshot from your gallery.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="pro-box scanbox03">
                        <div className="step-img">
                        <img src={Step2} alt="" /></div>
                        <p>Step 2 </p>
                        <h4>Point & Detect QR</h4>
                       <p>Point your camera steadily at the QR code within the frame, or let our scanner automatically detect and decode the uploaded image.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="pro-box scanbox03">
                        <div className="step-img">
                        <img src={Step3} alt="" />
                        </div>
                        <p>Step 3 </p>
                        <h4>View & Take Action</h4>
                        <p>Point your camera at the QR code in the frame, or let our scanner automatically detect and decode the uploaded image.</p>
                    </div>
                </div>
            </div>
        </div>
      
    </section>
  )
}

export default Process
