/**
 * User repository contract. Infrastructure implementations provide these methods.
 * @typedef {Object} UserRepository
 * @property {(email: string) => Promise<Object|null>} findAuthenticationByEmail
 * @property {(id: string) => Promise<Object|null>} findAuthenticationById
 * @property {(input: Object) => Promise<Object>} create
 * @property {(options: Object) => Promise<Object>} list
 * @property {(id: string) => Promise<Object|null>} setActive
 */

module.exports = {};
