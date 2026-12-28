<?php
declare(strict_types=1);

/**
 * DevQon
 *
 * This source file is available under the GNU General Public License version 3 (GPLv3).
 * Full copyright and license information is available in
 * LICENSE.md which is distributed with this source code.
 *
 *  @license    GPLv3
 */

namespace Devqon\Bundle\AdminBundle\Security\Authenticator;

use Devqon\Security\User\User;
use Devqon\Tool\Authentication;
use Devqon\Tool\Session;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Session\Attribute\AttributeBagInterface;
use Symfony\Component\Security\Core\Exception\AuthenticationException;
use Symfony\Component\Security\Http\Authenticator\Passport\Badge\UserBadge;
use Symfony\Component\Security\Http\Authenticator\Passport\Passport;
use Symfony\Component\Security\Http\Authenticator\Passport\SelfValidatingPassport;

/**
 * @internal
 */
class AdminTokenAuthenticator extends AdminAbstractAuthenticator
{
    public function supports(Request $request): ?bool
    {
        return $request->attributes->get('_route') === self::DEVQON_ADMIN_LOGIN_CHECK
            && $request->get('token');
    }

    public function authenticate(Request $request): Passport
    {
        $devqonUser = Authentication::authenticateToken($request->get('token'));

        if ($devqonUser) {
            $devqonUser->setTwoFactorAuthentication('required', false);

            $userBadge = new UserBadge($devqonUser->getUsername(), function () use ($devqonUser) {
                return new User($devqonUser);
            });

            if ($request->get('reset', false)) {
                // save the information to session when the user want's to reset the password
                // this is because otherwise the old password is required => see also DEVQON-1468

                Session::useBag($request->getSession(), function (AttributeBagInterface $adminSession) {
                    $adminSession->set('password_reset', true);
                });
            }

            return new SelfValidatingPassport($userBadge);
        }

        throw new AuthenticationException('Failed to authenticate with username and token');
    }
}
