# I opened chats per different efforts

## I set cursor in plan mode:
The project has a frontend and a backend, the story below defines what needs to be implemented which will required a database definition a service and an implementation on the frontend, limit to use the frameworks already available,  follow best practices for frontend development creating simple components and also using a modern ui implementation, accessibility wcag AA, unit tests using the react testing library, use trcp for service consumption https://trpc.io/docs (and install the dependency) and for the backend using express following backend best practices as well, allow cors for the front end and create rest endpoints
Story describing the feature to implement:
Como reclutador,
Quiero tener la capacidad de añadir nuevos candidatos al sistema ATS,
Para poder gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación
Acceso a la función:
Debe existir un botón o enlace claramente visible en el dashboard principal del reclutador que permita añadir un nuevo candidato.

Formulario de registro:
Al seleccionar la opción de añadir candidato, se mostrará un formulario con los siguientes campos obligatorios:

Nombre

Apellido

Correo electrónico

Teléfono

Dirección

Educación

Experiencia laboral

Validación de datos:
El formulario debe validar la información antes de enviarla.

El correo electrónico debe tener un formato válido.

Los campos obligatorios no deben quedar vacíos.

Carga de documentos:
El reclutador podrá cargar el CV del candidato en formato PDF o DOCX.

Confirmación de registro:
Tras enviar el formulario correctamente, el sistema mostrará un mensaje de confirmación indicando que el candidato fue añadido exitosamente.

Manejo de errores:
En caso de error (por ejemplo, un fallo de conexión con el servidor), el sistema debe mostrar un mensaje informativo y claro para el usuario.

Compatibilidad y accesibilidad:
La funcionalidad debe ser usable desde distintos dispositivos y navegadores, cumpliendo con buenas prácticas de accesibilidad.

for the BE follow this file structure:
.
├── src/
│   ├── controllers/
│   │   ├── userController.js
│   │   └── productController.js
│   ├── routes/
│   │   ├── userRoutes.js
│   │   └── productRoutes.js
│   ├── services/
│   │   ├── userService.js
│   │   └── productService.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── config/
│   │   └── db.js
│   ├── utils/
│   │   └── helperFunctions.js
│   └── app.js
├── package.json
└── .env

for the FE follow this sample structure:
    src/
    ├── components/
    │   ├── Profile.js
    │   ├── Feed.js
    │   └── Avatar.js
    ├── hooks/
    │   └── useAuth.js
    ├── services/
    │   └── UserService.js
    ├── utils/
    │   └── helpers.js
    └── pages/
        └── HomePage.js

## Had an issue experimenting with tailwins so in the end I removed it and mixed an issue resolving query on it
there is an issue with tailwind, let's change everything to use sass instead
there is an issue with tailwind, let's change everything to use sass instead
unit tests are being included on the site's build and throwing an error
ERROR in src/tests/CandidateForm.test.tsx:43:28
TS2339: Property 'setup' does not exist on type '{ click: (element: Element, init?: MouseEventInit | undefined, { skipHover, clickCount, skipPointerEventsCheck, }?: (clickOptions & PointerOptions) | undefined) => void; ... 10 more ...; keyboard: { ...; }; }'.
    41 |
    42 |   it('shows validation errors for empty required fields', async () => {
  > 43 |     const user = userEvent.setup();
       |                            ^^^^^
    44 |     render(<CandidateForm />);
    45 |
    46 |     const submitButton = screen.getByRole('button', { name: /add candidate/i });
ERROR in src/tests/CandidateForm.test.tsx:57:28
TS2339: Property 'setup' does not exist on type '{ click: (element: Element, init?: MouseEventInit | undefined, { skipHover, clickCount, skipPointerEventsCheck, }?: (clickOptions & PointerOptions) | undefined) => void; ... 10 more ...; keyboard: { ...; }; }'.
    55 |
    56 |   it('validates email format', async () => {
  > 57 |     const user = userEvent.setup();
       |                            ^^^^^
    58 |     render(<CandidateForm />);
    59 |
    60 |     const emailInput = screen.getByLabelText(/email/i);
ERROR in src/tests/CandidateForm.test.tsx:72:28
TS2339: Property 'setup' does not exist on type '{ click: (element: Element, init?: MouseEventInit | undefined, { skipHover, clickCount, skipPointerEventsCheck, }?: (clickOptions & PointerOptions) | undefined) => void; ... 10 more ...; keyboard: { ...; }; }'.
    70 |
    71 |   it('submits form with valid data', async () => {
  > 72 |     const user = userEvent.setup();


## I found some errors later when running and asked cursor to fix them
validations are failing no matter what I write I get on all fields errors
Add New Candidate
First Name*
Manuel
Invalid input: expected string, received undefined

Last Name*
TESTING
Invalid input: expected string, received undefined

Email*
test@manu.com
Invalid input: expected string, received undefined

Phone*
3006198809
Invalid input: expected string, received undefined

Address*
Calle 54 # 78 - 109
Education*
Work Experience*
error on the logs:
Warning: Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?

Check the render method of `CandidateForm`. Error Component Stack
    at Input (Input.tsx:11:1)
    at div (<anonymous>)
    at form (<anonymous>)
    at div (<anonymous>)
    at CandidateForm (CandidateForm.tsx:13:1)
    at div (<anonymous>)
    at AddCandidatePage (AddCandidatePage.tsx:8:1)
    at RenderedRoute (chunk-UIGDSWPH.mjs:5611:1)
    at Routes (chunk-UIGDSWPH.mjs:6461:1)
    at Router (chunk-UIGDSWPH.mjs:6404:1)
    at BrowserRouter (chunk-UIGDSWPH.mjs:9551:1)
    at App (<anonymous>)
    at QueryClientProvider (QueryClientProvider.tsx:71:1)
    at TRPCProvider (createHooksInternal-063195fc.mjs:200:1)
overrideMethod @ hook.js:608
printWarning @ react-dom.development.js:86
error @ react-dom.development.js:60
validateFunctionComponentInDev @ react-dom.development.js:20222
mountIndeterminateComponent @ react-dom.development.js:20189
beginWork @ react-dom.development.js:21626
beginWork$1 @ react-dom.development.js:27465
performUnitOfWork @ react-dom.development.js:26596
workLoopConcurrent @ react-dom.development.js:26582
renderRootConcurrent @ react-dom.development.js:26544
performConcurrentWorkOnRoot @ react-dom.development.js:25777
workLoop @ scheduler.development.js:266
flushWork @ scheduler.development.js:239
performWorkUntilDeadline @ scheduler.development.js:533Understand this error
3hook.js:608 Warning: Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?

Check the render method of `CandidateForm`. Error Component Stack
    at Input (Input.tsx:11:1)
    at form (<anonymous>)
    at div (<anonymous>)
    at CandidateForm (CandidateForm.tsx:13:1)
    at div (<anonymous>)
    at AddCandidatePage (AddCandidatePage.tsx:8:1)
    at RenderedRoute (chunk-UIGDSWPH.mjs:5611:1)
    at Routes (chunk-UIGDSWPH.mjs:6461:1)
    at Router (chunk-UIGDSWPH.mjs:6404:1)
    at BrowserRouter (chunk-UIGDSWPH.mjs:9551:1)
    at App (<anonymous>)
    at QueryClientProvider (QueryClientProvider.tsx:71:1)
    at TRPCProvider (createHooksInternal-063195fc.mjs:200:1)
overrideMethod @ hook.js:608
printWarning @ react-dom.development.js:86
error @ react-dom.development.js:60
validateFunctionComponentInDev @ react-dom.development.js:20222
mountIndeterminateComponent @ react-dom.development.js:20189
beginWork @ react-dom.development.js:21626
beginWork$1 @ react-dom.development.js:27465
performUnitOfWork @ react-dom.development.js:26596
workLoopConcurrent @ react-dom.development.js:26582
renderRootConcurrent @ react-dom.development.js:26544
performConcurrentWorkOnRoot @ react-dom.development.js:25777
workLoop @ scheduler.development.js:266
flushWork @ scheduler.development.js:239
performWorkUntilDeadline @ scheduler.development.js:533Understand this error
2hook.js:608 Warning: Function components cannot be given refs. Attempts to access this ref will fail. Did you mean to use React.forwardRef()?

Check the render method of `CandidateForm`. Error Component Stack
    at Textarea (Textarea.tsx:12:1)
    at form (<anonymous>)
    at div (<anonymous>)
    at CandidateForm (CandidateForm.tsx:13:1)
    at div (<anonymous>)
    at AddCandidatePage (AddCandidatePage.tsx:8:1)

I now got the following error, is it possible that the database has no tables? I haven't run any scripts to create anything, no migrations no nothing


## Found that there was no easy way to debug and also an issue on the ui so I set it again to plan mode
we have a couple of issues
* we are just showing "Failed to fetch"when there is an error calling the api and instead of a more user friendly one
* when an element is added I do not have a way to at least check that there item is actually on the database, I would like following the same logic and programming patterns to show a listing that is refreshed when an item is added or when loading the page