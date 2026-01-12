"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTestimoniesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const testimonies_service_1 = require("./testimonies.service");
let UserTestimoniesController = class UserTestimoniesController {
    constructor(testimoniesService) {
        this.testimoniesService = testimoniesService;
    }
    findUserTestimonies(userId, page = '1', limit = '30', req) {
        const pageNumber = Number(page) || 1;
        const limitNumber = Number(limit) || 30;
        return this.testimoniesService.findByUser(userId, pageNumber, limitNumber, req.user.id);
    }
};
exports.UserTestimoniesController = UserTestimoniesController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Obtenir les témoignages personnels d’un utilisateur' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Retourne les témoignages de cet utilisateur' }),
    __param(0, (0, common_1.Param)('userId')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __param(3, (0, common_1.Request)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Object, Object]),
    __metadata("design:returntype", void 0)
], UserTestimoniesController.prototype, "findUserTestimonies", null);
exports.UserTestimoniesController = UserTestimoniesController = __decorate([
    (0, swagger_1.ApiTags)('testimonies'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('users/:userId/testimonies'),
    __metadata("design:paramtypes", [testimonies_service_1.TestimoniesService])
], UserTestimoniesController);
//# sourceMappingURL=user-testimonies.controller.js.map