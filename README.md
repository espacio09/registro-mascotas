<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Database setup

The backend reads `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, and `DB_NAME`
from the process environment for all database connections. Set these variables
before starting it to use an isolated test database. If omitted, the previous
local defaults remain in effect. The backend does not automatically load `.env`.

Before using the veterinarians API, apply
`sql/20261110_vet_address_fields.sql` to the PostgreSQL database used by the
backend. It ensures the `street`, `house_number`, `postal_code`, and `city`
columns exist, migrates any existing `address` values to `city`, and removes the
old `address` column. Apply `sql/20261110_vet_phone_number.sql` as well; the API
field `phone` maps to the database column `phone_number`. The backend does not
synchronize entity changes automatically.

Before using owner deletion, apply
`sql/20261006_archive_owners_and_pets.sql` to the PostgreSQL database used by the
backend. It creates the `archivoOwners` and `archivoPets` archive tables and
links archived pets to their archived owner.

Before using appointments, apply `sql/20261117_create_appointments.sql` and
`sql/20261118_add_appointment_notes.sql` in that order. The first creates the
appointments table; the second adds `notes` for databases where the table
already existed. The API creates appointments with `POST /appointments`, lists
all appointments with `GET /appointments`, and lists a pet's appointments with
`GET /pets/:id/appointments`. Supported statuses are `SCHEDULED`, `COMPLETED`,
and `CANCELLED`.

Before creating or listing visits, apply
`sql/20261123_create_visits.sql` and `sql/20261124_visit_status.sql` after the
appointment migrations. The second migration adds `visit_status` and maps
existing visit statuses to the supported values: `OPEN`, `IN_PROGRESS`,
`COMPLETED`, and `FOLLOW_UP_REQUIRED`. Visits are created with
`POST /appointments/:id/visits` and listed with `GET /visits`.
Each appointment can have only one visit. Creating another returns HTTP 409
without changing the appointment or creating a billing. Existing duplicate
visits are not removed automatically.
Apply `sql/20261124_visit_follow_up_date.sql` after the visit migrations to
store optional date-only follow-up reminders. A reminder does not create an
appointment, and existing `FOLLOW_UP_REQUIRED` visits remain listed.
Update a visit's clinical details with `PATCH /visits/:id`, supplying `reason`,
`diagnosis`, `treatment`, `medication`, `visitNotes`, `indication`, and
`visitStatus`, plus `followUpDate` as `YYYY-MM-DD` or `null`. Send empty strings
to clear optional clinical text fields.
Delete visits with `DELETE /visits` and a JSON body containing a non-empty
`visitIds` array. The deletion is atomic and also deletes their associated
billings; the linked appointments are retained.

Apply `sql/20261124_create_billings.sql` after the visit migrations to create a
Billing in `OPEN` status for each existing Visit. New visits also create an
associated Billing automatically. All billings are listed with `GET /billings`;
the homepage Billing tile counts billings whose status is not `COMPLETED`.

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# all backend tests, including HTTP integration tests with mocked services
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
