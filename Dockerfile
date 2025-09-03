FROM cdsui-dev-local.dockerhub-phx.oci.oraclecorp.com/rapidnodejs:latest

COPY web/ /opt/web

COPY server.cjs /opt/

RUN npm config set @gbu:registry https://artifacthub-phx.oci.oraclecorp.com/api/npm/cdsui-npm-local

RUN cd /opt && \
     npm install @gbu/rapid-server@18.1.0

CMD ["node", "/opt/server.cjs"]

EXPOSE 3000 3001