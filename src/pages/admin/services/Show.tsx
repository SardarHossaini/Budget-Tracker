import { useEffect, useState } from 'react'
import Footer from '../../../components/Footer'
import Header from '../../../components/Header'
import Sidebar from '../../../components/Sidebar'
import { apiUrl, token } from '../../../components/http'
import { Link } from 'react-router-dom'

function Show() {
  const [services, setServices] = useState([])
  const fetchServices = async () => {
    const res = await fetch(apiUrl + 'services', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token()}`,
      },
    })
    const result = await res.json()
    setServices(result.data)
  }

  const handleDelete = async (id: number) => {
    console.log(id)
    // const res = await fetch(apiUrl + `services/${id}`, {
    //   method: 'DELETE',
    //   headers: {
    //     'Content-Type': 'application/json',
    //     Accept: 'application/json',
    //     Authorization: `Bearer ${token()}`,
    //   },
    // })
    // const reslut = await res.json()
    // console.log(reslut)
    // fetchServices();
  }
  useEffect(() => {
    fetchServices()
  }, [])
  return (
    <>
      <Header />
      <main>
        <div className="container my-5">
          <div className="row">
            <div className="col-md-3">
              <Sidebar />
            </div>
            <div className="col-md-9 dashboard">
              <div className="card shadow border-0">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between">
                    <h4>Services</h4>
                    <Link
                      to="/admin/services/create"
                      className="btn btn-primary"
                    >
                      create
                    </Link>
                  </div>
                  <hr />
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <td>ID</td>
                        <td>Title</td>
                        <td>Slug</td>
                        <td>Status</td>
                        <td>Action</td>
                      </tr>
                    </thead>
                    <tbody>
                      {services.map(
                        (service: {
                          id: number
                          title: string
                          slug: string
                          status: number
                        }) => (
                          <tr key={service.id}>
                            <td>{service.id}</td>
                            <td>{service.title}</td>
                            <td>{service.slug}</td>
                            <td>{service.status == 1 ? 'active' : 'block'}</td>
                            <td>
                              <a href="" className="btn btn-primary">
                                Edit
                              </a>
                              <a
                                href=""
                                className="btn btn-secondary ms-2"
                                onClick={() => handleDelete(service.id)}
                              >
                                Delete
                              </a>
                            </td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Show
