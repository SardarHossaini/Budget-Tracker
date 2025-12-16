import { useForm } from 'react-hook-form'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './admin/context/Auth'
import { apiUrl } from '../components/http'

interface Userlogin {
  email: string
  password: string
}

function Login() {
  const { login } = useContext(AuthContext)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Userlogin>()

  const onSubmit = async (data: Userlogin) => {
    const res = await fetch(apiUrl + 'authenticate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    const result = await res.json()
    if (!result.status) {
      setError(result.message)
    } else {
      const userInfo: { id: string; token: string } = {
        id: result.id,
        token: result.token,
      }
      localStorage.setItem('userInfo', JSON.stringify(userInfo))
      login(userInfo)
      navigate('/admin/dashboard')
    }
  }
  return (
    <>
      <Header />
      <main>
        <div className="container my-5 d-flex justify-content-center">
          <div className="login-form my-5">
            <div className="card shadow border-0">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit(onSubmit)}>
                  {error && (
                    <div className="alert alert-danger">
                      <strong>Error! </strong>
                      {error}
                    </div>
                  )}
                  <h3 className="mb-3">Login form</h3>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Email
                    </label>
                    <input
                      {...register('email', {
                        required: 'email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'invalid email',
                        },
                      })}
                      type="email"
                      placeholder="email"
                      className={`form-control ${errors.email && 'is-invalid'}`}
                    />
                    {errors.email && (
                      <p className="text-danger pt-2">
                        {errors.email?.message}
                      </p>
                    )}
                  </div>
                  <div className="mb-3">
                    <label htmlFor="" className="form-label">
                      Password
                    </label>
                    <input
                      {...register('password', {
                        required: 'password is required',
                        minLength: {
                          value: 6,
                          message: 'password must be 6 or more',
                        },
                      })}
                      type="password"
                      className={`form-control ${
                        errors.password && 'is-invalid'
                      }`}
                    />
                    {errors.password && (
                      <p className="text-danger pt-2">
                        {errors.password?.message}
                      </p>
                    )}
                  </div>
                  <button type="submit" className="btn btn-primary">
                    login
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default Login
