import AppLogo from '@/components/AppLogo'
import { currentYear } from '@/helpers'
import { Link } from "react-router";
import { Button, Card, Col, Container, Form, FormControl, FormLabel, Row } from 'react-bootstrap'
import useLogin from '@/hooks/useLogin';
import { Controller } from 'react-hook-form';

const Index = () => {
  const { control, login, loading } = useLogin()

  return (
    <div className="auth-box overflow-hidden align-items-center d-flex" style={{ minHeight: '100vh' }}>
      <Container>
        <Row className="justify-content-center">
          <Col xxl={4} md={6} sm={8}>
            <Card className="p-4">
              <div className="auth-brand text-center mb-4">
                <AppLogo />
                <p className="text-muted w-lg-75 mt-3 mx-auto">
                  Let’s get you signed in. Enter your email and password to continue.
                </p>
              </div>

              <Form onSubmit={login}>
                {/* Email */}
                <div className="mb-3 form-group">
                  <FormLabel>
                    Email address <span className="text-danger">*</span>
                  </FormLabel>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field, fieldState }) => (
                      <>
                        <FormControl
                          {...field}
                          type="email"
                          placeholder="you@example.com"
                          isInvalid={!!fieldState.error}
                        />
                        {fieldState.error && (
                          <FormControl.Feedback type="invalid">
                            {fieldState.error.message}
                          </FormControl.Feedback>
                        )}
                      </>
                    )}
                  />
                </div>

                {/* Password */}
                <div className="mb-3 form-group">
                  <FormLabel>
                    Password <span className="text-danger">*</span>
                  </FormLabel>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field, fieldState }) => (
                      <>
                        <FormControl
                          {...field}
                          type="password"
                          placeholder="••••••••"
                          isInvalid={!!fieldState.error}
                        />
                        {fieldState.error && (
                          <FormControl.Feedback type="invalid">
                            {fieldState.error.message}
                          </FormControl.Feedback>
                        )}
                      </>
                    )}
                  />
                </div>

                {/* Opciones */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="form-check">
                    <input className="form-check-input form-check-input-light fs-14" type="checkbox" id="rememberMe" />
                    <label className="form-check-label" htmlFor="rememberMe">
                      Keep me signed in
                    </label>
                  </div>
                  <Link
                    to="/auth/reset-password"
                    className="text-decoration-underline link-offset-3 text-muted"
                  >
                    Forgot Password?
                  </Link>
                </div>

                {/* Botón */}
                <div className="d-grid">
                  <Button
                    type="submit"
                    className="btn-primary fw-semibold py-2"
                    disabled={loading}
                  >
                      Sign In
                  </Button>
                </div>
              </Form>

              <p className="text-muted text-center mt-4 mb-0">
                New here?{' '}
                <Link
                  to="/auth/sign-up"
                  className="text-decoration-underline link-offset-3 fw-semibold"
                >
                  Create an account
                </Link>
              </p>
            </Card>

            <p className="text-center text-muted mt-4 mb-0">
              © {currentYear} De La Sur — by <span className="fw-semibold">André</span>
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Index