import { Link, useNavigate } from 'react-router-dom'
import Footer from '../../../components/Footer'
import Header from '../../../components/Header'
import Sidebar from '../../../components/Sidebar'
import { useForm } from 'react-hook-form'
import { apiUrl, token } from '../../../components/http'
import { useState } from 'react'

type CreateService = {
  title: string
  slug: string
  short_desc: string
  content: string
  status: string
}

function Create() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateService>()
  const navigate = useNavigate()
  const [isDisable, setIsDisable] = useState(false)
  const [error, setError] = useState<string | null>()

  const onSubmit = async (data: CreateService) => {
    const res = await fetch(apiUrl + 'services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${token()}`,
      },
      body: JSON.stringify(data),
    })
    const reslut = await res.json()
    console.log(reslut)
    if (reslut.status) {
      navigate('/admin/services')
    } else {
      setError('this is exist already please change it')
    }
  }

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
                    <h4>Create Service</h4>
                    <Link to="/admin/services" className="btn btn-primary">
                      Back
                    </Link>
                  </div>
                  <hr />
                  <form onSubmit={handleSubmit(onSubmit)}>
                    {error && <p className="text-danger">{error}</p>}
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Title
                      </label>
                      <input
                        type="text"
                        className={`form-control ${
                          errors.title && 'is-invalid'
                        }`}
                        {...register('title', {
                          required: 'Title is required',
                        })}
                      />
                      {errors.title && (
                        <p className="invalid-feedback">
                          {errors.title?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Slug
                      </label>
                      <input
                        type="text"
                        {...register('slug', {
                          required: 'Slug is required',
                        })}
                        className={`form-control ${
                          errors.slug && 'is-invalid'
                        }`}
                      />
                      {errors.slug && (
                        <p className="invalid-feedback">
                          {errors.slug?.message}
                        </p>
                      )}
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Short Description
                      </label>
                      <input
                        type="text"
                        {...register('short_desc')}
                        className="form-control"
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="content" className="form-label">
                        Content
                      </label>
                      <textarea
                        {...register('content')}
                        id="content"
                        rows={4}
                        className="form-control"
                      ></textarea>
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Image
                      </label>
                      <input type="file" className="form-control" />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="" className="form-label">
                        Status
                      </label>
                      <select
                        {...register('status')}
                        id=""
                        className="form-control"
                      >
                        <option value="1">Active</option>
                        <option value="0">Block</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={isDisable}
                    >
                      Submit
                    </button>
                  </form>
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

export default Create
