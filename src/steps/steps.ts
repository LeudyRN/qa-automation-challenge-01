import { randomUUID } from 'node:crypto';
import { Given, When, Then } from '@cucumber/cucumber';
import { BooksPage } from '../pages/BooksPage';
import { LoginPage } from '../pages/LoginPage';
import { TestWorld } from '../support/world';

Given('que estoy en la página de login', async function (this: TestWorld) {
  await new LoginPage(this.page).open(this.base);
});

When('ingreso las credenciales válidas configuradas', async function (this: TestWorld) {
  const { QA_USERNAME, QA_PASSWORD } = process.env;
  if (!QA_USERNAME || !QA_PASSWORD) {
    throw new Error('Configurar QA_USERNAME y QA_PASSWORD para ejecutar @AUT-01');
  }
  await new LoginPage(this.page).login(QA_USERNAME, QA_PASSWORD);
});

Then('mi perfil muestra el usuario autenticado y el botón de cerrar sesión', async function (this: TestWorld) {
  await new LoginPage(this.page).expectAuthenticated(process.env.QA_USERNAME!);
});

When('ingreso credenciales inválidas', async function (this: TestWorld) {
  await new LoginPage(this.page).login(`invalid-qa-${randomUUID()}`, 'Invalid123!');
});

Then('permanezco en login y veo el mensaje de credenciales inválidas', async function (this: TestWorld) {
  await new LoginPage(this.page).expectInvalid();
});

Given('que estoy en el catálogo de libros', async function (this: TestWorld) {
  await new BooksPage(this.page).open(this.base);
});

When('busco la palabra clave existente configurada', async function (this: TestWorld) {
  await new BooksPage(this.page).search(this.keyword);
});

Then('se muestra al menos un libro y todos los títulos contienen la palabra clave', async function (this: TestWorld) {
  await new BooksPage(this.page).expectMatches(this.keyword);
});

When('busco una palabra clave inexistente', async function (this: TestWorld) {
  await new BooksPage(this.page).search(`zz-no-book-${randomUUID()}`);
});

Then('la tabla del catálogo queda sin filas de resultados', async function (this: TestWorld) {
  await new BooksPage(this.page).expectEmpty();
});
