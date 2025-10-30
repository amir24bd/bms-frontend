import React from 'react'

function Banner() {
    return (
        <div className='row row-cols-1 row-cols-md-2'>
            <div className='col'>
                <div>
                    <img src="https://i.ibb.co.com/YFHj9Nxm/blood-msp.jpg" class="d-block w-100" alt="..." />
                </div>
            </div>
            <div className='col'>
                <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src="https://i.ibb.co.com/35DMbjdQ/banner-blood.jpg" class="d-block w-100" alt="..." />
                        </div>
                        <div class="carousel-item">
                            <img src="https://i.ibb.co.com/Q7PWGdnb/banner-pw.jpg" class="d-block w-100" alt="..." />
                        </div>
                        <div class="carousel-item">
                            <img src="https://i.ibb.co.com/MDHKTD5V/banner-ot.jpg" class="d-block w-100" alt="..." />
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
        </div>

    )
}

export default Banner
