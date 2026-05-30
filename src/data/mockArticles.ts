import type { KCSArticle } from '../types';

export const mockArticles: KCSArticle[] = [
  {
    id: 'KCS-001',
    title: 'Certificate Trust Issues After Cluster Upgrade',
    category: 'Authentication',
    tags: ['certificates', 'x509', 'upgrade', 'image-pull', 'trust'],
    severity: 'high',
    problem: 'After upgrading OpenShift cluster, pods fail to pull images with x509 certificate errors indicating certificate signed by unknown authority.',
    symptoms: [
      'Pods stuck in CrashLoopBackOff or ImagePullBackOff',
      'Error: x509: certificate signed by unknown authority',
      'Image pull failures from registry.redhat.io',
      'Issue appeared immediately after cluster upgrade'
    ],
    resolution: `1. Verify the cluster's certificate authority bundle:
   oc get cm -n openshift-config-managed default-ingress-cert

2. Update the image pull secret if needed:
   oc get secret pull-secret -n openshift-config -o json | jq -r '.data.".dockerconfigjson"' | base64 -d

3. Refresh the certificate trust bundle:
   oc delete pod -n openshift-image-registry <registry-pod-name>

4. If using custom CA certificates, update the cluster-wide proxy configuration:
   oc edit proxy/cluster

5. Restart affected pods after certificate update:
   oc delete pod <pod-name> -n <namespace>`,
    relatedArticles: ['KCS-012', 'KCS-023', 'KCS-034'],
    metadata: {
      views: 2847,
      successRate: 94,
      lastUpdated: '2026-04-15',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-002',
    title: 'Pod Network Connectivity Issues with OVN-Kubernetes',
    category: 'Networking',
    tags: ['ovn-kubernetes', 'cni', 'pod-networking', 'connectivity'],
    severity: 'critical',
    problem: 'Pods cannot communicate with each other or external services when using OVN-Kubernetes CNI plugin.',
    symptoms: [
      'Pod-to-pod connectivity failures',
      'Service endpoints unreachable',
      'DNS resolution working but connection timeouts',
      'ovn-controller pods showing errors in logs'
    ],
    resolution: `1. Check OVN-Kubernetes pod status:
   oc get pods -n openshift-ovn-kubernetes

2. Verify OVN northbound database connectivity:
   oc exec -n openshift-ovn-kubernetes ovnkube-master-xxxxx -- ovn-nbctl show

3. Check for network policy conflicts:
   oc get networkpolicy --all-namespaces

4. Restart OVN-Kubernetes pods if needed:
   oc delete pod -n openshift-ovn-kubernetes -l app=ovnkube-node

5. Verify IP address allocation and subnet configuration:
   oc get network.config.openshift.io cluster -o yaml`,
    relatedArticles: ['KCS-015', 'KCS-027', 'KCS-038'],
    metadata: {
      views: 4123,
      successRate: 89,
      lastUpdated: '2026-05-10',
      ocpVersions: ['4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-003',
    title: 'Persistent Volume Claims Stuck in Pending State',
    category: 'Storage',
    tags: ['pvc', 'storage', 'provisioning', 'pending'],
    severity: 'high',
    problem: 'PersistentVolumeClaims remain in Pending state and pods cannot mount storage volumes.',
    symptoms: [
      'PVC status shows Pending for extended period',
      'Events show "waiting for a volume to be created"',
      'Pods stuck in ContainerCreating state',
      'No matching PersistentVolume available'
    ],
    resolution: `1. Describe the PVC to check events:
   oc describe pvc <pvc-name> -n <namespace>

2. Verify StorageClass exists and is available:
   oc get storageclass

3. Check CSI driver pods are running:
   oc get pods -n openshift-cluster-csi-drivers

4. Ensure sufficient storage quota:
   oc get resourcequota -n <namespace>

5. Verify storage backend connectivity and credentials:
   oc logs -n openshift-cluster-csi-drivers <csi-driver-pod>

6. If using dynamic provisioning, check provisioner configuration:
   oc get storageclass <class-name> -o yaml`,
    relatedArticles: ['KCS-019', 'KCS-031', 'KCS-042'],
    metadata: {
      views: 3567,
      successRate: 92,
      lastUpdated: '2026-04-28',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-004',
    title: 'etcd Performance Degradation and High Latency',
    category: 'Performance',
    tags: ['etcd', 'performance', 'latency', 'disk-io'],
    severity: 'critical',
    problem: 'etcd cluster experiencing high latency causing API server slowness and cluster instability.',
    symptoms: [
      'API server requests taking longer than normal',
      'etcd leader elections occurring frequently',
      'Backend commit duration warnings in etcd logs',
      'Slow fsync duration on etcd database'
    ],
    resolution: `1. Check etcd metrics and latency:
   oc get --raw /metrics | grep etcd_disk

2. Verify disk performance on control plane nodes:
   fio --name=etcd-test --filename=/var/lib/etcd/test --size=22m --rw=write --bs=2300 --fdatasync=1

3. Review etcd pod resource limits:
   oc get pod -n openshift-etcd -o yaml | grep -A 5 resources

4. Compact etcd database if fragmented:
   oc exec -n openshift-etcd etcd-xxxxx -- etcdctl compact <revision>
   oc exec -n openshift-etcd etcd-xxxxx -- etcdctl defrag

5. Check for network latency between etcd members:
   oc rsh -n openshift-etcd etcd-xxxxx

6. Consider migrating to faster storage (NVMe SSD recommended)`,
    relatedArticles: ['KCS-008', 'KCS-021', 'KCS-035'],
    metadata: {
      views: 2934,
      successRate: 87,
      lastUpdated: '2026-05-15',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-005',
    title: 'OAuth Authentication Failures with LDAP Identity Provider',
    category: 'Authentication',
    tags: ['oauth', 'ldap', 'authentication', 'identity-provider'],
    severity: 'high',
    problem: 'Users unable to authenticate via LDAP identity provider, receiving authentication errors.',
    symptoms: [
      'Login failures with "invalid username or password"',
      'OAuth pods showing LDAP connection errors',
      'Bind operation failures in oauth-openshift logs',
      'Users exist in LDAP but cannot login to OpenShift'
    ],
    resolution: `1. Verify LDAP identity provider configuration:
   oc get oauth cluster -o yaml

2. Test LDAP connectivity from oauth pod:
   oc rsh -n openshift-authentication oauth-openshift-xxxxx
   ldapsearch -H ldap://ldap.example.com:389 -D "bind-dn" -w "password" -b "base-dn"

3. Check LDAP bind credentials secret:
   oc get secret ldap-bind-password -n openshift-config -o yaml

4. Verify certificate trust for LDAPS:
   oc get configmap ldap-ca -n openshift-config

5. Review oauth-openshift pod logs:
   oc logs -n openshift-authentication oauth-openshift-xxxxx

6. Ensure LDAP user attributes mapping is correct in OAuth configuration`,
    relatedArticles: ['KCS-013', 'KCS-024', 'KCS-037'],
    metadata: {
      views: 2156,
      successRate: 91,
      lastUpdated: '2026-04-20',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-006',
    title: 'Node Not Ready - Kubelet Certificate Rotation Issues',
    category: 'Provisioning',
    tags: ['node', 'kubelet', 'certificates', 'not-ready'],
    severity: 'critical',
    problem: 'Worker nodes showing NotReady status due to kubelet certificate rotation failures.',
    symptoms: [
      'Node status: NotReady',
      'Kubelet logs show certificate signing request denied',
      'Pods on affected nodes being evicted',
      'Certificate rotation failure messages'
    ],
    resolution: `1. Check node status and conditions:
   oc get nodes
   oc describe node <node-name>

2. Review pending CSRs:
   oc get csr | grep Pending

3. Approve pending kubelet serving certificates:
   oc adm certificate approve <csr-name>

4. Verify kubelet configuration on the node:
   ssh core@<node-ip>
   sudo cat /etc/kubernetes/kubelet.conf

5. Restart kubelet service if needed:
   sudo systemctl restart kubelet

6. Check machine-approver logs:
   oc logs -n openshift-cluster-machine-approver machine-approver-xxxxx`,
    relatedArticles: ['KCS-011', 'KCS-028', 'KCS-039'],
    metadata: {
      views: 3245,
      successRate: 88,
      lastUpdated: '2026-05-05',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-007',
    title: 'DNS Resolution Failures in Pod Network',
    category: 'Networking',
    tags: ['dns', 'coredns', 'resolution', 'networking'],
    severity: 'high',
    problem: 'Pods experiencing DNS resolution failures, unable to resolve service names or external domains.',
    symptoms: [
      'nslookup or dig commands fail inside pods',
      'Application errors indicating hostname not found',
      'CoreDNS pods showing query timeouts',
      'Intermittent DNS resolution issues'
    ],
    resolution: `1. Verify DNS operator and CoreDNS pods:
   oc get pods -n openshift-dns
   oc logs -n openshift-dns dns-default-xxxxx

2. Check DNS service endpoints:
   oc get svc -n openshift-dns
   oc get endpoints -n openshift-dns

3. Test DNS resolution from a test pod:
   oc run -it --rm debug --image=registry.access.redhat.com/ubi9/ubi --restart=Never -- nslookup kubernetes.default

4. Verify DNS operator configuration:
   oc get dns.operator/default -o yaml

5. Check for network policy blocking DNS:
   oc get networkpolicy --all-namespaces | grep dns

6. Restart CoreDNS pods if needed:
   oc delete pod -n openshift-dns -l dns.operator.openshift.io/daemonset-dns=default`,
    relatedArticles: ['KCS-002', 'KCS-018', 'KCS-029'],
    metadata: {
      views: 4567,
      successRate: 93,
      lastUpdated: '2026-05-12',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-008',
    title: 'High Memory Usage on Control Plane Nodes',
    category: 'Performance',
    tags: ['memory', 'control-plane', 'resource-usage', 'oom'],
    severity: 'high',
    problem: 'Control plane nodes consuming excessive memory, potentially leading to OOM conditions.',
    symptoms: [
      'Memory usage above 90% on control plane nodes',
      'API server or etcd pods being OOMKilled',
      'Cluster responsiveness degradation',
      'Kernel OOM killer messages in node logs'
    ],
    resolution: `1. Check memory usage on control plane nodes:
   oc adm top nodes | grep master

2. Review memory consumption by system pods:
   oc adm top pods -n openshift-etcd
   oc adm top pods -n openshift-kube-apiserver

3. Analyze memory leaks in API server logs:
   oc logs -n openshift-kube-apiserver kube-apiserver-xxxxx --tail=1000

4. Adjust resource limits if appropriate:
   oc edit daemonset -n openshift-etcd etcd

5. Check for excessive watch connections:
   oc get --raw /metrics | grep apiserver_watch

6. Review cluster scale and consider adding control plane capacity
7. Clear completed pods and jobs that may be cached:
   oc delete pod --field-selector=status.phase==Succeeded --all-namespaces`,
    relatedArticles: ['KCS-004', 'KCS-026', 'KCS-040'],
    metadata: {
      views: 2789,
      successRate: 85,
      lastUpdated: '2026-04-25',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-009',
    title: 'Ingress Controller Route Not Accessible',
    category: 'Networking',
    tags: ['ingress', 'routes', 'haproxy', 'router'],
    severity: 'high',
    problem: 'Application routes not accessible from external network despite route being created successfully.',
    symptoms: [
      'Route created but returns 503 Service Unavailable',
      'Application accessible via service but not route',
      'Ingress controller pod logs show backend errors',
      'HAProxy router showing no available endpoints'
    ],
    resolution: `1. Verify route configuration and status:
   oc get route <route-name> -n <namespace>
   oc describe route <route-name> -n <namespace>

2. Check service endpoints backing the route:
   oc get endpoints <service-name> -n <namespace>

3. Verify ingress controller pods are running:
   oc get pods -n openshift-ingress

4. Review router logs for errors:
   oc logs -n openshift-ingress router-default-xxxxx

5. Test service connectivity directly:
   oc run -it --rm debug --image=registry.access.redhat.com/ubi9/ubi --restart=Never -- curl http://<service-name>.<namespace>.svc:8080

6. Check for network policies blocking ingress:
   oc get networkpolicy -n <namespace>

7. Verify route annotations and TLS configuration if using HTTPS`,
    relatedArticles: ['KCS-017', 'KCS-025', 'KCS-036'],
    metadata: {
      views: 3892,
      successRate: 90,
      lastUpdated: '2026-05-08',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-010',
    title: 'Machine Config Operator Updates Stuck',
    category: 'Provisioning',
    tags: ['machine-config', 'mco', 'node-updates', 'stuck'],
    severity: 'high',
    problem: 'MachineConfig updates not progressing, nodes stuck in degraded or updating state.',
    symptoms: [
      'Nodes stuck with SchedulingDisabled',
      'MachineConfigPool showing degraded condition',
      'Node updates timing out during drain',
      'MCO pods showing synchronization errors'
    ],
    resolution: `1. Check MachineConfigPool status:
   oc get mcp
   oc describe mcp worker

2. Identify problematic nodes:
   oc get nodes -l node-role.kubernetes.io/worker --show-labels

3. Review machine-config-daemon logs:
   oc logs -n openshift-machine-config-operator machine-config-daemon-xxxxx

4. Manually uncordon stuck nodes if safe:
   oc adm uncordon <node-name>

5. Force node drain completion if stuck:
   oc adm drain <node-name> --ignore-daemonsets --delete-emptydir-data --force

6. Pause MCP to troubleshoot:
   oc patch mcp worker --type merge --patch '{"spec":{"paused":true}}'

7. Review rendered MachineConfigs:
   oc get machineconfigs | grep rendered`,
    relatedArticles: ['KCS-006', 'KCS-022', 'KCS-033'],
    metadata: {
      views: 2445,
      successRate: 86,
      lastUpdated: '2026-04-18',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-011',
    title: 'Cluster Autoscaler Not Scaling Nodes',
    category: 'Provisioning',
    tags: ['autoscaler', 'scaling', 'machinesets', 'capacity'],
    severity: 'medium',
    problem: 'Cluster autoscaler failing to provision new nodes despite pending pods requiring resources.',
    symptoms: [
      'Pods stuck in Pending state with insufficient resources',
      'No new machines being created',
      'Cluster autoscaler logs show scaling decisions but no action',
      'MachineSet replica count not increasing'
    ],
    resolution: `1. Check cluster autoscaler status:
   oc get clusterautoscaler
   oc describe clusterautoscaler default

2. Review autoscaler logs:
   oc logs -n openshift-machine-api cluster-autoscaler-xxxxx

3. Verify MachineSet configuration:
   oc get machinesets -n openshift-machine-api
   oc describe machineset <machineset-name> -n openshift-machine-api

4. Check MachineAutoscaler configuration:
   oc get machineautoscaler -n openshift-machine-api

5. Verify cloud provider quota and capacity:
   # AWS: Check EC2 limits
   # Azure: Check subscription quotas
   # GCP: Check project quotas

6. Ensure MachineSet has correct resource annotations:
   oc edit machineset <machineset-name> -n openshift-machine-api`,
    relatedArticles: ['KCS-020', 'KCS-032', 'KCS-041'],
    metadata: {
      views: 1834,
      successRate: 88,
      lastUpdated: '2026-05-01',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-012',
    title: 'Image Registry Pod Failing to Start',
    category: 'Storage',
    tags: ['image-registry', 'storage', 'pvc', 'registry'],
    severity: 'high',
    problem: 'OpenShift internal image registry pod repeatedly crashing or failing to start properly.',
    symptoms: [
      'image-registry pod in CrashLoopBackOff',
      'Registry unavailable for internal image builds',
      'Storage-related errors in registry logs',
      'PVC mount failures for registry storage'
    ],
    resolution: `1. Check image registry operator status:
   oc get configs.imageregistry.operator.openshift.io/cluster -o yaml

2. Verify registry pod status and logs:
   oc get pods -n openshift-image-registry
   oc logs -n openshift-image-registry image-registry-xxxxx

3. Check PVC status for registry storage:
   oc get pvc -n openshift-image-registry

4. Verify storage backend configuration:
   oc get configs.imageregistry.operator.openshift.io/cluster -o yaml | grep -A 10 storage

5. For cloud storage (S3, Azure Blob, GCS), verify credentials:
   oc get secret -n openshift-image-registry

6. Reconfigure registry storage if needed:
   oc patch configs.imageregistry.operator.openshift.io cluster --type merge --patch '{"spec":{"storage":{"pvc":{"claim":""}}}}'`,
    relatedArticles: ['KCS-003', 'KCS-023', 'KCS-034'],
    metadata: {
      views: 2678,
      successRate: 91,
      lastUpdated: '2026-04-22',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-013',
    title: 'RBAC Permissions Preventing User Access',
    category: 'Authentication',
    tags: ['rbac', 'permissions', 'roles', 'access-control'],
    severity: 'medium',
    problem: 'Users unable to perform actions due to insufficient RBAC permissions despite role assignments.',
    symptoms: [
      'Forbidden errors when accessing resources',
      'User has role binding but cannot access resources',
      'Kubectl/oc commands fail with permission denied',
      'Inconsistent access across namespaces'
    ],
    resolution: `1. Verify user's role bindings:
   oc get rolebindings,clusterrolebindings --all-namespaces -o wide | grep <username>

2. Check specific role permissions:
   oc describe clusterrole <role-name>
   oc describe role <role-name> -n <namespace>

3. Test user permissions with can-i:
   oc auth can-i <verb> <resource> --as=<username> -n <namespace>

4. Review group memberships if using groups:
   oc get groups
   oc describe group <group-name>

5. Check for conflicting or overriding bindings:
   oc get rolebindings -n <namespace> -o yaml

6. Create appropriate RoleBinding if missing:
   oc create rolebinding <binding-name> --clusterrole=<role> --user=<username> -n <namespace>`,
    relatedArticles: ['KCS-005', 'KCS-024', 'KCS-037'],
    metadata: {
      views: 3123,
      successRate: 94,
      lastUpdated: '2026-05-03',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-014',
    title: 'Operator Installation Failing with Dependency Issues',
    category: 'Provisioning',
    tags: ['operators', 'olm', 'installation', 'dependencies'],
    severity: 'medium',
    problem: 'Operator installation via OperatorHub fails with dependency resolution or InstallPlan errors.',
    symptoms: [
      'Subscription shows UpgradePending or InstallPlanMissing',
      'InstallPlan not being created or stuck',
      'CSV shows failed condition',
      'Dependency resolution errors in OLM logs'
    ],
    resolution: `1. Check Subscription status:
   oc get subscription <subscription-name> -n <namespace>
   oc describe subscription <subscription-name> -n <namespace>

2. Review InstallPlan:
   oc get installplan -n <namespace>
   oc describe installplan <plan-name> -n <namespace>

3. Check ClusterServiceVersion status:
   oc get csv -n <namespace>
   oc describe csv <csv-name> -n <namespace>

4. Review catalog source health:
   oc get catalogsource -n openshift-marketplace
   oc logs -n openshift-marketplace <catalogsource-pod>

5. Manually approve InstallPlan if needed:
   oc patch installplan <plan-name> -n <namespace> --type merge --patch '{"spec":{"approved":true}}'

6. Verify operator namespace has required permissions and resources`,
    relatedArticles: ['KCS-030', 'KCS-043'],
    metadata: {
      views: 2234,
      successRate: 87,
      lastUpdated: '2026-04-30',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-015',
    title: 'NetworkPolicy Blocking Pod Communication',
    category: 'Networking',
    tags: ['networkpolicy', 'security', 'isolation', 'connectivity'],
    severity: 'medium',
    problem: 'Network policies inadvertently blocking legitimate pod-to-pod or pod-to-service communication.',
    symptoms: [
      'Connection timeouts between pods',
      'Pods can resolve DNS but cannot connect',
      'Communication works when NetworkPolicy is deleted',
      'Ingress/egress rules appear correct but traffic blocked'
    ],
    resolution: `1. List all NetworkPolicies affecting the namespace:
   oc get networkpolicy -n <namespace>
   oc describe networkpolicy <policy-name> -n <namespace>

2. Verify pod labels match policy selectors:
   oc get pods -n <namespace> --show-labels

3. Test without NetworkPolicy temporarily:
   oc delete networkpolicy <policy-name> -n <namespace>
   # Test connectivity, then recreate policy

4. Check for default deny policies:
   oc get networkpolicy -n <namespace> -o yaml | grep -A 5 podSelector

5. Add explicit allow rules for required traffic:
   # Example: Allow DNS
   - to:
     - namespaceSelector:
         matchLabels:
           name: openshift-dns
     ports:
     - protocol: UDP
       port: 53

6. Use oc debug to test connectivity:
   oc debug -n <namespace> <pod-name> -- curl <target-service>`,
    relatedArticles: ['KCS-002', 'KCS-007', 'KCS-027'],
    metadata: {
      views: 1987,
      successRate: 89,
      lastUpdated: '2026-04-27',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-016',
    title: 'Build Pod Failing with Resource Quota Exceeded',
    category: 'Provisioning',
    tags: ['builds', 'resource-quota', 'limits', 'capacity'],
    severity: 'low',
    problem: 'OpenShift builds failing because resource quotas prevent build pod creation.',
    symptoms: [
      'Build fails immediately without running',
      'Error: exceeded quota in namespace',
      'Build pod never gets created',
      'ResourceQuota limits preventing pod scheduling'
    ],
    resolution: `1. Check resource quota in namespace:
   oc get resourcequota -n <namespace>
   oc describe resourcequota -n <namespace>

2. View current resource usage:
   oc describe quota -n <namespace>

3. Check build configuration resource requests:
   oc get bc <buildconfig-name> -n <namespace> -o yaml | grep -A 5 resources

4. Increase quota if appropriate:
   oc edit resourcequota <quota-name> -n <namespace>

5. Reduce build resource requests:
   oc patch bc <buildconfig-name> -n <namespace> --type=json -p='[{"op":"replace","path":"/spec/resources/limits/memory","value":"1Gi"}]'

6. Clean up completed builds to free resources:
   oc delete build -n <namespace> --field-selector=status.phase==Complete`,
    relatedArticles: ['KCS-044'],
    metadata: {
      views: 1456,
      successRate: 92,
      lastUpdated: '2026-05-06',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-017',
    title: 'Route TLS Certificate Issues',
    category: 'Networking',
    tags: ['routes', 'tls', 'certificates', 'ingress', 'https'],
    severity: 'medium',
    problem: 'HTTPS routes showing certificate errors or using default certificates instead of custom certs.',
    symptoms: [
      'Browser shows certificate warning',
      'Wrong certificate being served',
      'TLS handshake failures',
      'Default ingress certificate instead of custom cert'
    ],
    resolution: `1. Verify route TLS configuration:
   oc get route <route-name> -n <namespace> -o yaml

2. Check certificate validity:
   echo | openssl s_client -connect <route-host>:443 -servername <route-host> 2>/dev/null | openssl x509 -noout -dates -subject

3. Verify custom certificate secret:
   oc get secret <tls-secret> -n <namespace> -o yaml

4. Ensure certificate matches route hostname:
   openssl x509 -in <cert-file> -noout -text | grep -A 1 "Subject Alternative Name"

5. Update route with correct certificate:
   oc create route edge <route-name> --service=<service-name> --cert=<cert-file> --key=<key-file> --ca-cert=<ca-file> -n <namespace>

6. For wildcard certificates, configure default ingress controller:
   oc create secret tls custom-certs-default --cert=<cert-file> --key=<key-file> -n openshift-ingress
   oc patch ingresscontroller default -n openshift-ingress-operator --type=merge --patch='{"spec":{"defaultCertificate":{"name":"custom-certs-default"}}}'`,
    relatedArticles: ['KCS-001', 'KCS-009', 'KCS-025'],
    metadata: {
      views: 2567,
      successRate: 90,
      lastUpdated: '2026-04-24',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-018',
    title: 'Service Mesh Control Plane Installation Failure',
    category: 'Networking',
    tags: ['service-mesh', 'istio', 'installation', 'operators'],
    severity: 'medium',
    problem: 'OpenShift Service Mesh control plane fails to install or pods fail to reach ready state.',
    symptoms: [
      'ServiceMeshControlPlane shows not ready',
      'Istiod pod failing to start',
      'Jaeger or Kiali installation errors',
      'Webhook validation failures'
    ],
    resolution: `1. Check ServiceMeshControlPlane status:
   oc get smcp -n istio-system
   oc describe smcp <smcp-name> -n istio-system

2. Verify required operators are installed:
   oc get csv -n openshift-operators | grep -E "servicemesh|jaeger|kiali"

3. Review control plane pod logs:
   oc logs -n istio-system deployment/istiod-<smcp-name>

4. Check for resource constraints:
   oc get pods -n istio-system -o json | jq '.items[] | select(.status.phase!="Running")'

5. Verify webhook configuration:
   oc get validatingwebhookconfiguration | grep istio
   oc get mutatingwebhookconfiguration | grep istio

6. Delete and recreate SMCP if corrupted:
   oc delete smcp <smcp-name> -n istio-system
   oc apply -f <smcp-yaml>`,
    relatedArticles: ['KCS-014', 'KCS-045'],
    metadata: {
      views: 1723,
      successRate: 84,
      lastUpdated: '2026-05-09',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-019',
    title: 'CSI Driver Volume Attachment Timeout',
    category: 'Storage',
    tags: ['csi', 'volume-attachment', 'timeout', 'storage'],
    severity: 'high',
    problem: 'Pods stuck in ContainerCreating due to CSI volume attachment timeouts.',
    symptoms: [
      'Pod shows VolumeAttachment timeout in events',
      'Multi-attach error for volume',
      'CSI driver logs show attachment failures',
      'Volume remains attached to old node'
    ],
    resolution: `1. Check VolumeAttachment objects:
   oc get volumeattachment | grep <pvc-name>
   oc describe volumeattachment <va-name>

2. Verify CSI driver pods are healthy:
   oc get pods -n openshift-cluster-csi-drivers
   oc logs -n openshift-cluster-csi-drivers <csi-driver-pod>

3. Check for stale volume attachments:
   oc get volumeattachment -o json | jq '.items[] | select(.spec.nodeName=="<old-node>")'

4. Force delete stale VolumeAttachment if safe:
   oc delete volumeattachment <va-name>

5. Verify storage backend shows volume detached:
   # AWS: Check EBS volume attachment status
   # Azure: Check disk attachment status

6. Restart CSI driver pods if needed:
   oc delete pod -n openshift-cluster-csi-drivers -l app=<csi-driver>`,
    relatedArticles: ['KCS-003', 'KCS-012', 'KCS-031'],
    metadata: {
      views: 2012,
      successRate: 86,
      lastUpdated: '2026-04-29',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-020',
    title: 'Machine API Provider Credential Issues',
    category: 'Provisioning',
    tags: ['machine-api', 'credentials', 'cloud-provider', 'authentication'],
    severity: 'high',
    problem: 'Machine API failing to provision or manage machines due to cloud provider credential issues.',
    symptoms: [
      'Machine creation failures with authentication errors',
      'Cloud provider API access denied',
      'Machines stuck in Provisioning phase',
      'Credential rotation breaking machine operations'
    ],
    resolution: `1. Check machine-api-operator logs:
   oc logs -n openshift-machine-api machine-api-operator-xxxxx

2. Verify cloud credentials secret:
   # AWS:
   oc get secret aws-cloud-credentials -n openshift-machine-api -o yaml
   # Azure:
   oc get secret azure-cloud-credentials -n openshift-machine-api -o yaml

3. Test credentials with cloud provider CLI:
   # AWS: aws sts get-caller-identity
   # Azure: az account show
   # GCP: gcloud auth list

4. Update credentials if expired or rotated:
   oc create secret generic <cloud>-cloud-credentials -n openshift-machine-api --from-file=<key-file> --dry-run=client -o yaml | oc apply -f -

5. Restart machine-api controllers:
   oc delete pod -n openshift-machine-api -l api=clusterapi

6. Verify IAM permissions are sufficient for machine operations`,
    relatedArticles: ['KCS-011', 'KCS-032'],
    metadata: {
      views: 1634,
      successRate: 88,
      lastUpdated: '2026-05-04',
      ocpVersions: ['4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-021',
    title: 'API Server Request Throttling and Rate Limiting',
    category: 'Performance',
    tags: ['api-server', 'throttling', 'rate-limiting', 'performance'],
    severity: 'medium',
    problem: 'Excessive API requests being throttled, causing slow cluster operations and client timeouts.',
    symptoms: [
      'HTTP 429 Too Many Requests errors',
      'Client-side request throttling messages',
      'Slow kubectl/oc command responses',
      'APF (API Priority and Fairness) rejections in metrics'
    ],
    resolution: `1. Check API server throttling metrics:
   oc get --raw /metrics | grep apiserver_flowcontrol

2. Identify clients making excessive requests:
   oc get --raw /metrics | grep apiserver_request_total
   oc logs -n openshift-kube-apiserver kube-apiserver-xxxxx | grep -i throttl

3. Review FlowSchema and PriorityLevelConfiguration:
   oc get flowschemas
   oc get prioritylevelconfigurations

4. Increase priority level concurrency if appropriate:
   oc edit prioritylevelconfiguration <level-name>

5. Optimize client behavior:
   # Use watch instead of list-watch loops
   # Implement exponential backoff
   # Add selectors to list operations

6. Check for inefficient controllers or operators:
   oc get --raw /metrics | grep workqueue_depth`,
    relatedArticles: ['KCS-004', 'KCS-008', 'KCS-026'],
    metadata: {
      views: 1845,
      successRate: 82,
      lastUpdated: '2026-04-26',
      ocpVersions: ['4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-022',
    title: 'Container Runtime Socket Connection Failures',
    category: 'Provisioning',
    tags: ['crio', 'container-runtime', 'socket', 'kubelet'],
    severity: 'critical',
    problem: 'Kubelet unable to connect to CRI-O container runtime socket, preventing pod operations.',
    symptoms: [
      'Node NotReady with container runtime not responding',
      'Cannot create or delete pods on affected node',
      'CRI-O socket connection refused errors',
      'Kubelet showing runtime endpoint errors'
    ],
    resolution: `1. Check CRI-O service status on node:
   ssh core@<node-ip>
   sudo systemctl status crio

2. Verify CRI-O socket exists and permissions:
   ls -la /var/run/crio/crio.sock

3. Check CRI-O logs for errors:
   sudo journalctl -u crio -n 100

4. Test socket connectivity:
   sudo crictl --runtime-endpoint unix:///var/run/crio/crio.sock ps

5. Restart CRI-O service if needed:
   sudo systemctl restart crio

6. Restart kubelet after CRI-O recovery:
   sudo systemctl restart kubelet

7. Check for disk space issues on node:
   df -h /var/lib/containers`,
    relatedArticles: ['KCS-006', 'KCS-010', 'KCS-046'],
    metadata: {
      views: 1523,
      successRate: 87,
      lastUpdated: '2026-05-07',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-023',
    title: 'Image Pull Secrets Not Working',
    category: 'Authentication',
    tags: ['image-pull', 'secrets', 'registry', 'authentication'],
    severity: 'medium',
    problem: 'Pods unable to pull images from private registries despite image pull secrets being configured.',
    symptoms: [
      'ImagePullBackOff with authentication errors',
      'Pull secret exists but not being used',
      'Works for some pods but not others',
      'Service account lacks imagePullSecrets reference'
    ],
    resolution: `1. Verify image pull secret exists:
   oc get secret <secret-name> -n <namespace>
   oc get secret <secret-name> -n <namespace> -o yaml

2. Check secret is linked to service account:
   oc get sa <service-account> -n <namespace> -o yaml | grep -A 5 imagePullSecrets

3. Link secret to service account if missing:
   oc secrets link <service-account> <secret-name> --for=pull -n <namespace>

4. Verify secret format is correct:
   oc get secret <secret-name> -n <namespace> -o jsonpath='{.data.\.dockerconfigjson}' | base64 -d | jq

5. Test credentials manually:
   podman login <registry-url> --authfile=<extracted-config>

6. Recreate secret with correct credentials:
   oc create secret docker-registry <secret-name> --docker-server=<registry> --docker-username=<user> --docker-password=<pass> -n <namespace>`,
    relatedArticles: ['KCS-001', 'KCS-012', 'KCS-047'],
    metadata: {
      views: 2789,
      successRate: 93,
      lastUpdated: '2026-05-11',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-024',
    title: 'ServiceAccount Token Volume Mount Failures',
    category: 'Authentication',
    tags: ['serviceaccount', 'tokens', 'volume-mounts', 'authentication'],
    severity: 'medium',
    problem: 'Pods failing to start due to ServiceAccount token volume mount issues.',
    symptoms: [
      'Pod stuck in ContainerCreating',
      'Events show secret volume mount errors',
      'ServiceAccount token not being created',
      'Token controller errors in logs'
    ],
    resolution: `1. Check ServiceAccount exists:
   oc get sa <service-account> -n <namespace>
   oc describe sa <service-account> -n <namespace>

2. Verify token secret creation:
   oc get secrets -n <namespace> | grep <service-account>-token

3. Check pod serviceAccountName specification:
   oc get pod <pod-name> -n <namespace> -o yaml | grep -A 2 serviceAccount

4. Review service-account-token-controller logs:
   oc logs -n openshift-kube-controller-manager kube-controller-manager-xxxxx | grep token

5. Manually create ServiceAccount if missing:
   oc create sa <service-account> -n <namespace>

6. Force token regeneration:
   oc delete secret <sa-token-secret> -n <namespace>
   # Wait for automatic recreation

7. Check for permission issues in namespace:
   oc auth can-i create secrets --as=system:serviceaccount:openshift-kube-controller-manager:service-account-token-controller -n <namespace>`,
    relatedArticles: ['KCS-005', 'KCS-013', 'KCS-048'],
    metadata: {
      views: 1678,
      successRate: 89,
      lastUpdated: '2026-04-23',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-025',
    title: 'Egress Network Policy Not Working',
    category: 'Networking',
    tags: ['egress', 'network-policy', 'firewall', 'external-access'],
    severity: 'medium',
    problem: 'Pods unable to access external services despite egress network policies configured.',
    symptoms: [
      'External API calls timing out',
      'Internet connectivity failures from pods',
      'Works without NetworkPolicy, fails with it',
      'Egress rules appear correct but blocked'
    ],
    resolution: `1. Verify egress NetworkPolicy configuration:
   oc get networkpolicy -n <namespace>
   oc get networkpolicy <policy-name> -n <namespace> -o yaml

2. Check for default deny egress policy:
   oc get networkpolicy -n <namespace> -o yaml | grep -A 10 "policyTypes.*Egress"

3. Test connectivity with policy temporarily removed:
   oc delete networkpolicy <policy-name> -n <namespace>
   # Test external access
   oc apply -f <policy-yaml>

4. Verify pod labels match policy selector:
   oc get pods -n <namespace> --show-labels

5. Add explicit egress rules for external access:
   # Allow all egress:
   egress:
   - to:
     - ipBlock:
         cidr: 0.0.0.0/0
         except:
         - 169.254.169.254/32

6. Check for EgressFirewall or EgressNetworkPolicy:
   oc get egressfirewall -n <namespace>
   oc get egressnetworkpolicy -n <namespace>`,
    relatedArticles: ['KCS-009', 'KCS-015', 'KCS-017'],
    metadata: {
      views: 1934,
      successRate: 85,
      lastUpdated: '2026-05-02',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  },
  {
    id: 'KCS-026',
    title: 'Prometheus Monitoring Stack Disk Space Issues',
    category: 'Performance',
    tags: ['prometheus', 'monitoring', 'disk-space', 'storage'],
    severity: 'high',
    problem: 'Prometheus running out of disk space, causing monitoring data loss and pod failures.',
    symptoms: [
      'Prometheus pod showing disk pressure',
      'Metrics missing or incomplete',
      'TSDB compaction failures',
      'PVC for Prometheus near capacity'
    ],
    resolution: `1. Check Prometheus PVC usage:
   oc get pvc -n openshift-monitoring
   oc exec -n openshift-monitoring prometheus-k8s-0 -- df -h /prometheus

2. Review retention configuration:
   oc get configmap cluster-monitoring-config -n openshift-monitoring -o yaml

3. Reduce retention period to free space:
   oc edit configmap cluster-monitoring-config -n openshift-monitoring
   # Add or modify:
   prometheusK8s:
     retention: 7d  # Reduce from default 15d

4. Expand PVC if possible:
   oc patch pvc prometheus-k8s-db-prometheus-k8s-0 -n openshift-monitoring --type merge -p '{"spec":{"resources":{"requests":{"storage":"100Gi"}}}}'

5. Clean up TSDB manually if critical:
   oc exec -n openshift-monitoring prometheus-k8s-0 -- rm -rf /prometheus/wal/old/*

6. Review metrics cardinality:
   oc exec -n openshift-monitoring prometheus-k8s-0 -- promtool tsdb analyze /prometheus`,
    relatedArticles: ['KCS-003', 'KCS-008', 'KCS-040'],
    metadata: {
      views: 2345,
      successRate: 90,
      lastUpdated: '2026-04-21',
      ocpVersions: ['4.10', '4.11', '4.12', '4.13', '4.14']
    }
  }
];

export const getArticleById = (id: string): KCSArticle | undefined => {
  return mockArticles.find(article => article.id === id);
};

export const getArticlesByCategory = (category: string): KCSArticle[] => {
  return mockArticles.filter(article => article.category === category);
};

export const getArticlesByTags = (tags: string[]): KCSArticle[] => {
  return mockArticles.filter(article =>
    article.tags.some(tag => tags.includes(tag))
  );
};
