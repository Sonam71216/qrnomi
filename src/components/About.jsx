import React from 'react'
import AboutImg from '../assets/images/about01.png'
import Fk from '../assets/images/icons/4k-icon.svg'
import Brand from '../assets/images/icons/brand-icon.svg'
import Camera from '../assets/images/icons/camera-icon.svg'
import Screen from '../assets/images/icons/screen-icon.svg'
import Browser from '../assets/images/icons/browser-icon01.svg'
import Highscan from '../assets/images/icons/high-scan.svg'
import ScrollSection from '../components/ScrollSection';

function About() {
    return (
        <section className='about-sec pd-120'>
            <div className="container">
                <ScrollSection  variant="up" className="qrn-delay-1">
                <div className="section-heading text-center">
                    <span className='eyebrow'>About us</span>
                    <h2>Create & Scan High-Quality QR Codes</h2>
                    <p>QR Nomi gives creators, marketers, and businesses complete creative freedom to design professional QR codes without subscriptions, watermarks, or scan limits. Everything you generate belongs 100% to you—ready for digital screens or commercial print.</p>
                </div>
                </ScrollSection>
                <div className="row mt-5">
                    <div className="col-lg-4">
                        <div className="left-side">
                            <ScrollSection  variant="up" className="qrn-delay-1">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Fk} />
                            </div>
                            <div className="ab-point">
                                <h4>Crisp 4K Output</h4>
                                <p>High-resolution 4K QR codes stay sharp and clear on flyers, menus, and product packaging.</p>
                            </div>
                        </div>
                    </ScrollSection>
                    <ScrollSection  variant="up" className="qrn-delay-2">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Camera} />
                            </div>
                            <div className="ab-point">

                                <h4>Instant Camera Scanning</h4>
                                <p>Fast camera recognition lets smartphones scan codes smoothly from screens or printed surfaces.</p>
                            </div>
                        </div>
                        </ScrollSection>
                        <ScrollSection  variant="up" className="qrn-delay-3">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Highscan} />
                            </div>
                            <div className="ab-point">

                                <h4>High Scan Reliability</h4>
                                <p>Balanced contrast and clean spacing ensure dependable scans across different devices and lighting.</p>
                            </div>
                        </div>
                        </ScrollSection>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="ab-img">
                            <img src={AboutImg} />
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="right-side">
                             <ScrollSection  variant="up" className="qrn-delay-1">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Brand} />
                            </div>
                            <div className="ab-point">
                                <h4>Custom Brand Styling</h4>
                                <p>Add brand colors, frames, and center logos while keeping every QR code easy to scan.</p>
                            </div>
                        </div>
                        </ScrollSection>
                        <ScrollSection  variant="up" className="qrn-delay-2">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Screen} />
                            </div>
                            <div className="ab-point">

                                <h4>Screen & Print Ready</h4>
                                <p>Built to perform seamlessly on digital screens and physical prints without losing clarity.</p>
                            </div>
                        </div>
                        </ScrollSection>
                        <ScrollSection  variant="up" className="qrn-delay-3">
                        <div className="ab-div">
                            <div className="ab-icon">
                                <img src={Browser} />
                            </div>
                            <div className="ab-point">

                                <h4>Fast Browser Workflow:</h4>
                                <p>Generate and customize QR codes quickly in your browser without installing extra software.</p>
                            </div>
                        </div>
                        </ScrollSection>
                    </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;